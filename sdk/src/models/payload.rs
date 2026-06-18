use std::path::PathBuf;

use bytes::Bytes;

/// [`Payload`] is an enum containing the types that the
/// SDK can upload to storage. Each variant is expected to implement [`PayloadExt`] so the SDK
/// can derive required upload metadata.
#[derive(Debug, Clone)]
pub enum Payload {
    File(PathBuf),
    Bytes(Bytes),
}
