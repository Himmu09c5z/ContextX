use anchor_lang::prelude::*;

#[derive(Accounts)]
pub struct Init<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,

    #[account(
        init,
        space = 8 + ::core::mem::size_of::<ContextXConfig>(),
        seeds = [
            "contextx-config".as_ref()
        ],
        bump,
        payer = payer,
    )]
    pub config: Account<'info, ContextXConfig>,

    pub system_program: Program<'info, System>,
}

#[account]
pub struct ContextXConfig {
    pub admin: Pubkey,
    pub shades_per_byte: u64,
}

pub fn contextx_config() -> Pubkey {
    Pubkey::find_program_address(&["contextx-config".as_ref()], &crate::ID).0
}