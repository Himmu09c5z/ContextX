use anchor_lang::prelude::*;

use super::init::ContextXConfig;

#[derive(Accounts)]
pub struct Update<'info> {
    #[account(mut)]
    pub admin: Signer<'info>,

    #[account(
        mut,
        seeds = [
            "contextx-config".as_ref()
        ],
        bump,
        has_one = admin,
    )]
    pub config: Account<'info, ContextXConfig>,
}