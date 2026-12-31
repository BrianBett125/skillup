import { describe, it, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { areSimilar, levenshteinDistance } from '../src/utils/similarityTest.js';
import corsMiddleware from '../src/middlewares/cors.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendRoot = path.resolve(__dirname, '..');

const createMockRes = () => {
  const headers = {};
  let statusCode = 200;
  let ended = false;
  return {
    headers,
    get statusCode() {
      return statusCode;
    },
    get ended() {
      return ended;
    },
    setHeader(key, value) {
      headers[key] = value;
    },
    status(code) {
      statusCode = code;
      return this;
    },
    end() {
      ended = true;
      return this;
    }
  };
};

describe('similarityTest', () => {
  it('computes levenshteinDistance with normalization', () => {
    assert.equal(levenshteinDistance('Intro to JS', '  intro   to js '), 0);
    assert.equal(levenshteinDistance('kitten', 'sitting'), 3);
    assert.equal(levenshteinDistance('', 'abc'), 3);
  });

  it('detects exact and near-duplicate titles', () => {
    assert.equal(areSimilar('Node Basics', 'node basics'), true);
    assert.equal(areSimilar('Personal Finance 101', 'Personal Finance 102'), true);
    assert.equal(areSimilar('Personal Finance 101', 'Web Development Bootcamp'), false);
    assert.equal(areSimilar('', ''), true);
    assert.equal(areSimilar('', 'Non-empty'), false);
  });
});

describe('corsMiddleware', () => {
  const originalCorsOrigin = process.env.CORS_ORIGIN;

  afterEach(() => {
    if (originalCorsOrigin === undefined) {
      delete process.env.CORS_ORIGIN;
    } else {
      process.env.CORS_ORIGIN = originalCorsOrigin;
    }
  });

  it('allows default localhost:5173 origin and calls next', () => {
    delete process.env.CORS_ORIGIN;
    const req = { method: 'GET', headers: { origin: 'http://localhost:5173' } };
    const res = createMockRes();
    let nextCalled = false;

    corsMiddleware(req, res, () => {
      nextCalled = true;
    });

    assert.equal(res.headers['Access-Control-Allow-Origin'], 'http://localhost:5173');
    assert.equal(res.headers['Access-Control-Allow-Headers'], 'Content-Type,X-Token');
    assert.equal(res.headers['Access-Control-Allow-Credentials'], 'true');
    assert.equal(nextCalled, true);
  });

  it('omits Access-Control-Allow-Origin for disallowed origins', () => {
    process.env.CORS_ORIGIN = 'https://app.example.com';
    const req = { method: 'GET', headers: { origin: 'https://evil.example.com' } };
    const res = createMockRes();
    let nextCalled = false;

    corsMiddleware(req, res, () => {
      nextCalled = true;
    });

    assert.equal(res.headers['Access-Control-Allow-Origin'], undefined);
    assert.equal(nextCalled, true);
  });

  it('short-circuits OPTIONS preflight with 204', () => {
    process.env.CORS_ORIGIN = 'https://app.example.com, https://admin.example.com';
    const req = { method: 'OPTIONS', headers: { origin: 'https://admin.example.com' } };
    const res = createMockRes();
    let nextCalled = false;

    corsMiddleware(req, res, () => {
      nextCalled = true;
    });

    assert.equal(res.headers['Access-Control-Allow-Origin'], 'https://admin.example.com');
    assert.equal(res.statusCode, 204);
    assert.equal(res.ended, true);
    assert.equal(nextCalled, false);
  });
});

describe('backend blocker regression checks', () => {
  it('synchronizeDb.js imports ExpertPurchasedCourse', () => {
    const source = readFileSync(path.join(backendRoot, 'src/storage/synchronizeDb.js'), 'utf8');
    assert.match(source, /import\s+ExpertPurchasedCourse\s+from\s+['"]\.\.\/modules\/expertPurchasedCourses\.js['"]/);
  });

  it('cartController.addToCart validates UUID and null-checks course before status', () => {
    const source = readFileSync(path.join(backendRoot, 'src/controllers/cartController.js'), 'utf8');
    const fnStart = source.indexOf('export const addToCart');
    const fnBody = source.slice(fnStart, source.indexOf('export const viewCart'));
    const uuidCheck = fnBody.indexOf('!isUuid(courseId)');
    const nullCheck = fnBody.indexOf('if (!course)');
    const statusCheck = fnBody.indexOf("course.status !== 'approved'");

    assert.ok(uuidCheck > -1, 'expected isUuid(courseId) check');
    assert.ok(nullCheck > -1, 'expected if (!course) check');
    assert.ok(statusCheck > -1, 'expected course.status check');
    assert.ok(nullCheck < statusCheck, 'if (!course) must run before reading course.status');
  });

  it('FileController.deleteLesson allows rejected courses to reach status check', () => {
    const source = readFileSync(path.join(backendRoot, 'src/controllers/FileController.js'), 'utf8');
    const fnStart = source.indexOf('static async deleteLesson');
    const fnBody = source.slice(fnStart, source.indexOf('static async getLessonsByCourse'));

    assert.doesNotMatch(fnBody, /Course\.findOne\(\{\s*where:\s*\{[^}]*status:\s*'draft'/);
    assert.match(fnBody, /course\.status\s*!==\s*'draft'\s*&&\s*course\.status\s*!==\s*'rejected'/);
  });

  it('server.js mounts corsMiddleware before express.json()', () => {
    const source = readFileSync(path.join(backendRoot, 'server.js'), 'utf8');
    const corsMount = source.indexOf('app.use(corsMiddleware)');
    const jsonMount = source.indexOf('app.use(express.json())');

    assert.ok(corsMount > -1, 'expected app.use(corsMiddleware)');
    assert.ok(corsMount < jsonMount, 'corsMiddleware should run before express.json()');
  });
});
