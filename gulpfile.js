var gulp = require("gulp");
var rename = require("gulp-rename");
var run = require("gulp-run");
var sourcemaps = require('gulp-sourcemaps');
var ts = require("gulp-typescript");
var jest = require('gulp-jest').default;

var tsproj = ts.createProject("tsconfig.json");

function genGrammar() {
  return run("nearleyc src/parser/Grammar.ne -o src/parser/Grammar.ts").exec();
}

function runTests() {
  return gulp.src('test').pipe(jest({
    "preprocessorIgnorePatterns": [
      "<rootDir>/dist/", "<rootDir>/node_modules/"
    ],
    "testPathIgnorePatterns": [
      "/utils/"
    ],
    "automock": false
  }));
}

function compileTs() {
  return tsproj.src()
    .pipe(sourcemaps.init())
    .pipe(tsproj()).js
    .pipe(sourcemaps.write("."))
    .pipe(gulp.dest("bin"));
}

var build = gulp.series(gulp.parallel(runTests, genGrammar), compileTs);

gulp.task('gen-grammar', genGrammar);
gulp.task('test', runTests);
gulp.task('build', build);
gulp.task('default', build);
