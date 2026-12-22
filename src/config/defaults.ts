import type { AppConfig } from './schema.js'

export const DEFAULT_CONFIG: AppConfig = {
  database: {
    host: 'localhost',
    port: 5432,
    database: 'open_brain',
    user: 'open_brain',
  },
  openai: {
    embedding_model: 'text-embedding-3-small',
    metadata_model: 'gpt-4o-mini',
  },
  capture: {
    auto_tag: true,
    auto_title: true,
  },
  stream: {
    ttl_days: 30,
    cleanup_on_startup: true,
  },
  distillation: {
    retry_base_ms: 60_000,
    retry_max_ms: 3_600_000,
    retry_max_attempts: 8,
    retry_poll_ms: 60_000,
    enabled: true,
    schedule: '0 3 * * *',
    model: 'gpt-4o-mini',
    temperature: 0.3,
    max_blocks_per_run: 200,
    min_block_length: 50,
  },
  memory: {
    require_source_ref: false,
    recall_limit: 8,
    recall_min_similarity: 0.35,
    hot_boost: 0.05,
    hot_min_opens: 2,
    hot_window_days: 14,
    cool_after_days: 30,
    tier_refresh_hours: 24,
  },
  http: {
    session_idle_minutes: 1440,
    session_sweep_minutes: 10,
  },
}
