import { execSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { ProjectAnswers, GeneratorOptions } from './types';

function run(cmd: string, cwd: string): void {
  execSync(cmd, { cwd, stdio: 'inherit' });
}

function detectPkgManager(): string {
  const { env } = process;
  if (env.npm_config_user_agent) {
    if (env.npm_config_user_agent.includes('bun')) return 'bun';
    if (env.npm_config_user_agent.includes('pnpm')) return 'pnpm';
    if (env.npm_config_user_agent.includes('yarn')) return 'yarn';
  }
  return 'npm';
}

function scaffoldExpress(name: string, dir: string): void {
  const srcDir = resolve(dir, 'src');
  mkdirSync(srcDir, { recursive: true });

  writeFileSync(resolve(dir, 'package.json'), JSON.stringify({
    name,
    version: '0.1.0',
    type: 'module',
    scripts: {
      dev: 'tsx watch src/index.ts',
      build: 'tsc',
      start: 'node dist/index.js',
    },
  }, null, 2) + '\n');

  writeFileSync(resolve(dir, 'tsconfig.json'), JSON.stringify({
    compilerOptions: {
      target: 'ESNext',
      module: 'Preserve',
      moduleResolution: 'bundler',
      strict: true,
      outDir: 'dist',
      rootDir: 'src',
    },
    include: ['src'],
  }, null, 2) + '\n');

  writeFileSync(resolve(srcDir, 'index.ts'), [
    "import express from 'express';",
    '',
    `const app = express();`,
    'const port = process.env.PORT ?? 3000;',
    '',
    'app.get("/", (_req, res) => {',
    "  res.json({ message: 'Hello from Express!' });",
    '});',
    '',
    'app.listen(port, () => {',
    `  console.log(\`Server running on http://localhost:\${port}\`);`,
    '});',
    '',
  ].join('\n'));

  writeFileSync(resolve(dir, '.gitignore'), 'node_modules\ndist\n.env\n');
}

function scaffoldFastAPI(name: string, dir: string): void {
  const appDir = resolve(dir, 'app');
  mkdirSync(appDir, { recursive: true });

  writeFileSync(resolve(dir, 'requirements.txt'), 'fastapi\nuvicorn\n\n');

  writeFileSync(resolve(appDir, '__init__.py'), '');

  writeFileSync(resolve(appDir, 'main.py'), [
    'from fastapi import FastAPI',
    '',
    'app = FastAPI(title="' + name + '")',
    '',
    '',
    '@app.get("/")',
    'async def root():',
    "    return {'message': 'Hello from FastAPI!'}",
    '',
  ].join('\n'));

  writeFileSync(resolve(dir, '.gitignore'), '__pycache__\n*.pyc\n.env\nvenv\n');
}

function scaffoldFlask(name: string, dir: string): void {
  const appDir = resolve(dir, 'app');
  mkdirSync(appDir, { recursive: true });

  writeFileSync(resolve(dir, 'requirements.txt'), 'flask\n\n');

  writeFileSync(resolve(appDir, '__init__.py'), [
    'from flask import Flask',
    '',
    '',
    'def create_app():',
    "    app = Flask(__name__)",
    '',
    '',
    "    @app.route('/')",
    '    def home():',
    "        return {'message': 'Hello from Flask!'}",
    '',
    '    return app',
    '',
  ].join('\n'));

  writeFileSync(resolve(dir, 'run.py'), [
    'from app import create_app',
    '',
    'app = create_app()',
    '',
    'if __name__ == "__main__":',
    '    app.run(debug=True)',
    '',
  ].join('\n'));

  writeFileSync(resolve(dir, '.gitignore'), '__pycache__\n*.pyc\n.env\nvenv\n');
}

function scaffoldGin(name: string, dir: string): void {
  writeFileSync(resolve(dir, 'main.go'), [
    'package main',
    '',
    'import (',
    '   "net/http"',
    '',
    '   "github.com/gin-gonic/gin"',
    ')',
    '',
    'func main() {',
    '   r := gin.Default()',
    '',
    '   r.GET("/", func(c *gin.Context) {',
    "       c.JSON(http.StatusOK, gin.H{",
    `           "message": "Hello from Gin!",`,
    '       })',
    '   })',
    '',
    `   r.Run() // listens on :8080`,
    '}',
    '',
  ].join('\n'));

  writeFileSync(resolve(dir, 'go.mod'), 'module ' + name + '\n\ngo 1.22\n');
  writeFileSync(resolve(dir, '.gitignore'), '/.env\n');
}

function scaffoldEcho(name: string, dir: string): void {
  writeFileSync(resolve(dir, 'main.go'), [
    'package main',
    '',
    'import (',
    '   "net/http"',
    '',
    '   "github.com/labstack/echo/v4"',
    ')',
    '',
    'func main() {',
    '   e := echo.New()',
    '',
    '   e.GET("/", func(c echo.Context) error {',
    "       return c.JSON(http.StatusOK, map[string]string{",
    `           "message": "Hello from Echo!",`,
    '       })',
    '   })',
    '',
    '   e.Logger.Fatal(e.Start(":8080"))',
    '}',
    '',
  ].join('\n'));

  writeFileSync(resolve(dir, 'go.mod'), 'module ' + name + '\n\ngo 1.22\n');
  writeFileSync(resolve(dir, '.gitignore'), '/.env\n');
}

function scaffoldFiber(name: string, dir: string): void {
  writeFileSync(resolve(dir, 'main.go'), [
    'package main',
    '',
    'import (',
    '   "log"',
    '',
    '   "github.com/gofiber/fiber/v2"',
    ')',
    '',
    'func main() {',
    '   app := fiber.New()',
    '',
    '   app.Get("/", func(c *fiber.Ctx) error {',
    "       return c.JSON(fiber.Map{",
    `           "message": "Hello from Fiber!",`,
    '       })',
    '   })',
    '',
    '   log.Fatal(app.Listen(":8080"))',
    '}',
    '',
  ].join('\n'));

  writeFileSync(resolve(dir, 'go.mod'), 'module ' + name + '\n\ngo 1.22\n');
  writeFileSync(resolve(dir, '.gitignore'), '/.env\n');
}

function scaffoldChi(name: string, dir: string): void {
  writeFileSync(resolve(dir, 'main.go'), [
    'package main',
    '',
    'import (',
    '   "net/http"',
    '',
    '   "github.com/go-chi/chi/v5"',
    '   "github.com/go-chi/chi/v5/middleware"',
    ')',
    '',
    'func main() {',
    '   r := chi.NewRouter()',
    '   r.Use(middleware.Logger)',
    '',
    '   r.Get("/", func(w http.ResponseWriter, r *http.Request) {',
    '       w.Header().Set("Content-Type", "application/json")',
    "       w.Write([]byte(`{\"message\": \"Hello from Chi!\"}`))",
    '   })',
    '',
    '   http.ListenAndServe(":8080", r)',
    '}',
    '',
  ].join('\n'));

  writeFileSync(resolve(dir, 'go.mod'), 'module ' + name + '\n\ngo 1.22\n');
  writeFileSync(resolve(dir, '.gitignore'), '/.env\n');
}

function scaffoldAxum(name: string, dir: string): void {
  const srcDir = resolve(dir, 'src');
  mkdirSync(srcDir, { recursive: true });

  writeFileSync(resolve(dir, 'Cargo.toml'), [
    '[package]',
    'name = "' + name.replace(/[^a-zA-Z0-9_-]/g, '_') + '"',
    'version = "0.1.0"',
    'edition = "2021"',
    '',
    '[dependencies]',
    'axum = "0.7"',
    'tokio = { version = "1", features = ["full"] }',
    'serde = { version = "1", features = ["derive"] }',
    'serde_json = "1"',
    'tracing = "0.1"',
    'tracing-subscriber = "0.3"',
    '',
  ].join('\n'));

  writeFileSync(resolve(srcDir, 'main.rs'), [
    'use axum::{',
    '   routing::get,',
    '   Json, Router,',
    '};',
    'use serde::Serialize;',
    'use std::net::SocketAddr;',
    '',
    '#[derive(Serialize)]',
    'struct Message {',
    '   message: String,',
    '}',
    '',
    'async fn root() -> Json<Message> {',
    '   Json(Message {',
    '       message: "Hello from Axum!".to_string(),',
    '   })',
    '}',
    '',
    '#[tokio::main]',
    'async fn main() {',
    '   tracing_subscriber::init();',
    '',
    '   let app = Router::new()',
    '       .route("/", get(root));',
    '',
    '   let addr = SocketAddr::from(([127, 0, 0, 1], 3000));',
    '   tracing::info!("listening on {}", addr);',
    '',
    '   let listener = tokio::net::TcpListener::bind(addr)',
    '       .await',
    '       .unwrap();',
    '   axum::serve(listener, app).await.unwrap();',
    '}',
    '',
  ].join('\n'));

  writeFileSync(resolve(dir, '.gitignore'), '/target\n.env\n');
}

function scaffoldActix(name: string, dir: string): void {
  const srcDir = resolve(dir, 'src');
  mkdirSync(srcDir, { recursive: true });

  writeFileSync(resolve(dir, 'Cargo.toml'), [
    '[package]',
    'name = "' + name.replace(/[^a-zA-Z0-9_-]/g, '_') + '"',
    'version = "0.1.0"',
    'edition = "2021"',
    '',
    '[dependencies]',
    'actix-web = "4"',
    'serde = { version = "1", features = ["derive"] }',
    'serde_json = "1"',
    'tokio = { version = "1", features = ["full"] }',
    '',
  ].join('\n'));

  writeFileSync(resolve(srcDir, 'main.rs'), [
    'use actix_web::{get, web, App, HttpServer, Responder};',
    'use serde::Serialize;',
    '',
    '#[derive(Serialize)]',
    'struct Message {',
    '   message: String,',
    '}',
    '',
    '#[get("/")]',
    'async fn root() -> impl Responder {',
    '   web::Json(Message {',
    '       message: "Hello from Actix Web!".to_string(),',
    '   })',
    '}',
    '',
    '#[actix_web::main]',
    'async fn main() -> std::io::Result<()> {',
    '   HttpServer::new(|| {',
    '       App::new()',
    '           .service(root)',
    '   })',
    '   .bind(("127.0.0.1", 8080))?',
    '   .run()',
    '   .await',
    '}',
    '',
  ].join('\n'));

  writeFileSync(resolve(dir, '.gitignore'), '/target\n.env\n');
}

function scaffoldRocket(name: string, dir: string): void {
  const srcDir = resolve(dir, 'src');
  mkdirSync(srcDir, { recursive: true });

  writeFileSync(resolve(dir, 'Cargo.toml'), [
    '[package]',
    'name = "' + name.replace(/[^a-zA-Z0-9_-]/g, '_') + '"',
    'version = "0.1.0"',
    'edition = "2021"',
    '',
    '[dependencies]',
    'rocket = "0.5"',
    'serde = { version = "1", features = ["derive"] }',
    'serde_json = "1"',
    '',
  ].join('\n'));

  writeFileSync(resolve(srcDir, 'main.rs'), [
    '#[macro_use] extern crate rocket;',
    '',
    'use serde::Serialize;',
    '',
    '#[derive(Serialize)]',
    'struct Message {',
    '   message: String,',
    '}',
    '',
    '#[get("/")]',
    'fn root() -> String {',
    '   String::from("Hello from Rocket!")',
    '}',
    '',
    '#[launch]',
    'fn rocket() -> _ {',
    '   rocket::build().mount("/", routes![root])',
    '}',
    '',
  ].join('\n'));

  writeFileSync(resolve(dir, '.gitignore'), '/target\n.env\n');
}

function scaffoldZap(name: string, dir: string): void {
  const srcDir = resolve(dir, 'src');
  mkdirSync(srcDir, { recursive: true });

  writeFileSync(resolve(dir, 'build.zig'), [
    'const std = @import("std");',
    '',
    'pub fn build(b: *std.Build) void {',
    '   const target = b.standardTargetOptions(.{});',
    '   const optimize = b.standardOptimizeOption(.{});',
    '',
    '   const exe = b.addExecutable(.{',
    '       .name = "' + name + '",',
    '       .root_source_file = .{ .path = "src/main.zig" },',
    '       .target = target,',
    '       .optimize = optimize,',
    '   });',
    '',
    '   const zap = b.dependency("zap", .{',
    '       .target = target,',
    '       .optimize = optimize,',
    '   });',
    '   exe.addModule("zap", zap.module("zap"));',
    '',
    '   b.installArtifact(exe);',
    '',
    '   const run_cmd = b.addRunArtifact(exe);',
    '   run_cmd.step.dependOn(b.getInstallStep());',
    '   if (b.args) |args| run_cmd.addArgs(args);',
    '',
    '   const run_step = b.step("run", "Run the app");',
    '   run_step.dependOn(&run_cmd.step);',
    '}',
    '',
  ].join('\n'));

  writeFileSync(resolve(srcDir, 'main.zig'), [
    'const std = @import("std");',
    'const zap = @import("zap");',
    '',
    'fn hello_handler(r: *zap.Request) void {',
    '   r.sendJson("{\\"message\\": \\"Hello from Zap!\\"}") catch return;',
    '}',
    '',
    'pub fn main() !void {',
    '   var listener = zap.HttpListener.init(.{',
    '       .port = 3000,',
    '       .on_request = hello_handler,',
    '       .log = true,',
    '   });',
    '   try listener.listen();',
    '',
    '   std.debug.print("Server running on http://localhost:3000\\n", .{});',
    '',
    '   try std.io.getStdIn().reader().readByte();',
    '   listener.deinit();',
    '}',
    '',
  ].join('\n'));

  writeFileSync(resolve(dir, '.gitignore'), '/zig-out\n/.zig-cache\n.env\n');
}

function scaffoldHttpZig(name: string, dir: string): void {
  const srcDir = resolve(dir, 'src');
  mkdirSync(srcDir, { recursive: true });

  writeFileSync(resolve(dir, 'build.zig'), [
    'const std = @import("std");',
    '',
    'pub fn build(b: *std.Build) void {',
    '   const target = b.standardTargetOptions(.{});',
    '   const optimize = b.standardOptimizeOption(.{});',
    '',
    '   const exe = b.addExecutable(.{',
    '       .name = "' + name + '",',
    '       .root_source_file = .{ .path = "src/main.zig" },',
    '       .target = target,',
    '       .optimize = optimize,',
    '   });',
    '',
    '   b.installArtifact(exe);',
    '',
    '   const run_cmd = b.addRunArtifact(exe);',
    '   run_cmd.step.dependOn(b.getInstallStep());',
    '   if (b.args) |args| run_cmd.addArgs(args);',
    '',
    '   const run_step = b.step("run", "Run the app");',
    '   run_step.dependOn(&run_cmd.step);',
    '}',
    '',
  ].join('\n'));

  writeFileSync(resolve(srcDir, 'main.zig'), [
    'const std = @import("std");',
    'const http = @import("http");',
    '',
    'pub fn main() !void {',
    '   var server = http.Server.init(.{',
    '       .address = "127.0.0.1",',
    '       .port = 3000,',
    '   });',
    '   defer server.deinit();',
    '',
    '   std.debug.print("Server running on http://localhost:3000\\n", .{});',
    '',
    '   while (true) {',
    '       var conn = try server.accept();',
    '       const response =',
    '           \\\\HTTP/1.1 200 OK\\r\\n',
    '           \\\\Content-Type: application/json\\r\\n',
    '           \\\\Content-Length: 27\\r\\n',
    '           \\\\r\\n',
    '           \\\\{\\"message\\":\\"Hello from http.zig!\\"};',
    '       _ = try conn.writer().write(response);',
    '       conn.close();',
    '   }',
    '}',
    '',
  ].join('\n'));

  writeFileSync(resolve(dir, '.gitignore'), '/zig-out\n/.zig-cache\n.env\n');
}

const scaffolders: Record<string, (name: string, dir: string) => void> = {
  express: scaffoldExpress,
  fastapi: scaffoldFastAPI,
  flask: scaffoldFlask,
  gin: scaffoldGin,
  echo: scaffoldEcho,
  fiber: scaffoldFiber,
  chi: scaffoldChi,
  axum: scaffoldAxum,
  actix: scaffoldActix,
  rocket: scaffoldRocket,
  zap: scaffoldZap,
  httpzig: scaffoldHttpZig,
};

function installJsDeps(deps: string[], dir: string): void {
  if (deps.length === 0) return;
  const pm = detectPkgManager();
  const depList = Array.from(new Set(deps.filter(Boolean)));
  if (depList.length === 0) return;
  run(`${pm} add ${depList.join(' ')}`, dir);
}

function installPipDeps(deps: string[], dir: string): void {
  for (const dep of deps) {
    if (dep) run(dep, dir);
  }
}

function installCargoDeps(deps: string[], dir: string): void {
  for (const dep of deps) {
    if (dep) run(dep, dir);
  }
}

function installGoDeps(deps: string[], dir: string): void {
  for (const dep of deps) {
    if (dep) run(dep, dir);
  }
}

function installZigDeps(_deps: string[], _dir: string): void {
  // zig deps are typically git dependencies specified in build.zig.zon
}

export async function generate(answers: ProjectAnswers, options: GeneratorOptions = {}): Promise<void> {
  const { language, framework, deps, name, directory } = answers;
  const dir = resolve(options.cwd ?? process.cwd(), directory, name);

  const scaffolder = scaffolders[framework.id];
  const isFromTemplate = scaffolder !== undefined;
  const hasCreateCmd = framework.create !== null;

  if (hasCreateCmd) {
    const cmd = framework.create!.replace(/\{name\}/g, name);
    run(cmd, resolve(options.cwd ?? process.cwd(), directory));
  } else if (isFromTemplate) {
    scaffolder(name, dir);
  } else {
    mkdirSync(dir, { recursive: true });
  }

  if (deps.length > 0) {
    const installCommands = deps
      .map(d => d.install)
      .filter(Boolean);

    if (installCommands.length > 0) {
      switch (language) {
        case 'typescript':
          installJsDeps(installCommands, dir);
          break;
        case 'python':
          installPipDeps(installCommands, dir);
          break;
        case 'rust':
          installCargoDeps(installCommands, dir);
          break;
        case 'go':
          installGoDeps(installCommands, dir);
          break;
        case 'zig':
          installZigDeps(installCommands, dir);
          break;
      }
    }
  }
}

export type { ProjectAnswers, GeneratorOptions } from './types';
