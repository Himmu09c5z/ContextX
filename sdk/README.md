# ContextX SDK

Rust SDK for ContextX — upload, manage, and summon off-chain context via Shadow Drive storage.

## Install

Add the crate to your `Cargo.toml`.

```toml
contextx-sdk = { path = "../sdk" }
```

### Examples

```rust
    //init tracing.rs subscriber
    tracing_subscriber::fmt()
        .with_env_filter("off,contextx_sdk=debug")
        .init();

    //load keypair from file
    let keypair = read_keypair_file(KEYPAIR_PATH).expect("failed to load keypair at path");

    //create ContextX client
    let client = ContextXClient::new(keypair, "https://ssc-dao.genesysgo.net");

    //derive the storage account pubkey
    let pubkey = keypair.pubkey();
    let (storage_account_key, _) =
        contextx_sdk::derived_addresses::storage_account(&pubkey, 0);

    // read files in directory
    let dir = tokio::fs::read_dir("multiple_uploads")
    .await
    .expect("failed to read multiple uploads dir");

    // create Vec of ContextFile structs for upload
    let mut files = tokio_stream::wrappers::ReadDirStream::new(dir)
        .map(|entry| {
            let entry = entry.expect("failed to read dir entry");
            Ok(ContextFile::file(
                entry.file_name().to_string_lossy().to_string(),
                entry.path(),
            ))
        })
        .collect::<Vec<_>>()
        .await;

    files.push(ContextFile::bytes(
        "hello.txt".to_string(),
        "hello world".as_bytes(),
    ));

    client.store_files(&storage_account_key, files).await?;
```

More examples can be found in the `example/` directory.