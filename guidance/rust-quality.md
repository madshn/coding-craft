# Rust Quality Standards

Not part of the npm package — Rust tooling is separate from the JS/TS ecosystem.

## Clippy

```bash
cargo clippy -- -D warnings -W clippy::pedantic
```

### Denied Lints

Add to `src-tauri/Cargo.toml` or `clippy.toml`:

```toml
# In Cargo.toml [lints.clippy] section or clippy.toml
unwrap_used = "deny"
expect_used = "deny"
panic = "deny"
todo = "deny"
dbg_macro = "deny"
await_holding_lock = "deny"
```

## Formatting

```bash
cargo fmt --check
```

## Dependency Auditing

```bash
cargo install cargo-deny
cargo deny check
```

## Pre-Commit Hook (lefthook)

```yaml
pre-commit:
  commands:
    clippy:
      root: "src-tauri/"
      glob: "*.rs"
      run: cargo clippy -- -D warnings
```

## CI

```yaml
- name: Rust lint
  run: cd src-tauri && cargo clippy -- -D warnings -W clippy::pedantic

- name: Rust format check
  run: cd src-tauri && cargo fmt --check

- name: Rust tests
  run: cd src-tauri && cargo test
```
