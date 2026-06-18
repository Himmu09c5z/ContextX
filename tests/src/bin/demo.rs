use std::{error::Error, path::PathBuf, rc::Rc, str::FromStr};

use anchor_client::{
    anchor_lang::system_program,
    solana_sdk::{
        commitment_config::CommitmentConfig,
        pubkey::Pubkey,
        signature::read_keypair_file,
        signature::{Keypair, Signer},
    },
    Client, Cluster, Program,
};

use anchor_spl::token;
use contextx::{instructions::init::contextx_config, ContextXConfig};
use contextx_tests::mock_shdw_mint;

fn main() -> Result<(), Box<dyn Error>> {
    // Get dev and mint key.
    let admin_key: Rc<Keypair> = Rc::new(
        read_keypair_file(
            PathBuf::from(env!("CARGO_MANIFEST_DIR"))
                .parent()
                .unwrap()
                .join("admin.json"),
        )
        .expect("example requires a keypair"),
    );
    let admin_ata = mock_shdw_mint(Rc::clone(&admin_key) as Rc<dyn Signer>)?;

    // Get client, program, and rpc client
    let url: Cluster = Cluster::Localnet;
    let client: Client = Client::new_with_options(
        url,
        Rc::clone(&admin_key) as Rc<dyn Signer>,
        CommitmentConfig::processed(),
    );
    let contextx_program: Program = client.program(contextx::ID);
    let user_program: Program = client.program(contextx_demo::ID);

    if let Err(e) = contextx_program
        .request()
        .accounts(contextx::accounts::Init {
            payer: admin_key.pubkey(),
            config: contextx_config(),
            system_program: system_program::ID,
        })
        .args(contextx::instruction::Init {})
        .send()
    {
        panic!("failed to initialize ContextX config {e:#?}");
    }
    let contextx_config_account: ContextXConfig =
        contextx_program.account(contextx_config())?;
    assert_eq!(
        contextx_config_account.admin,
        contextx::payout_authority::ID
    );
    assert_eq!(contextx_config_account.shades_per_byte, contextx::INIT_FEE);

    // Instruction arguments
    let storage_account =
        Pubkey::from_str("53AqvNpBsk3wci9do6buRwaRr3spLZE1ySNfEYxMZEqG")
            .unwrap();
    println!("storage account {:?}", storage_account.to_bytes());
    let filename = "test.txt";

    // Get metadata PDA
    let metadata_pda: Pubkey = Pubkey::find_program_address(
        &[
            admin_key.pubkey().as_ref(),
            storage_account.as_ref(),
            filename.as_ref(),
        ],
        &contextx::ID,
    )
    .0;
    let shdw_vault: Pubkey = Pubkey::find_program_address(
        &[metadata_pda.as_ref()],
        &contextx::ID,
    )
    .0;

    // Construct and send summon instruction
    let contextx_config_info = user_program.rpc().get_account(&contextx_config())?;
    println!("ContextX config is owned by {}", contextx_config_info.owner);
    if let Err(e) = user_program
        .request()
        .accounts(contextx_demo::accounts::Initialize {
            summoner: admin_key.pubkey(),
            summoner_token_account: admin_ata,
            metadata: metadata_pda,
            contextx_config: contextx_config(),
            shdw_vault,
            shdw_mint: contextx::shdw::ID,
            contextx_program: contextx::ID,
            token_program: token::ID,
            system_program: system_program::ID,
        })
        .args(contextx_demo::instruction::Initialize {})
        .signer(&*admin_key)
        .send()
    {
        panic!("kickoff ix failed: {e:#?}");
    }
    Ok(())
}