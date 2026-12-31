#ifndef FLASH_CUSTOM_PLAYER_H
#define FLASH_CUSTOM_PLAYER_H

#include <stddef.h>
#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

#define FLASH_CUSTOM_PLAYER_ABI_VERSION 1u

typedef struct FlashCustomPlayer FlashCustomPlayer;

typedef enum FlashCustomPlayerStatus {
  FLASH_CUSTOM_PLAYER_OK = 0,
  FLASH_CUSTOM_PLAYER_ERR_INVALID_ARGUMENT = -1,
  FLASH_CUSTOM_PLAYER_ERR_INVALID_STATE = -2,
  FLASH_CUSTOM_PLAYER_ERR_CLOSED = -3,
  FLASH_CUSTOM_PLAYER_ERR_NO_SOURCE = -4,
  FLASH_CUSTOM_PLAYER_ERR_LOAD_FAILED = -5,
  FLASH_CUSTOM_PLAYER_ERR_DECODER_FAILED = -6,
  FLASH_CUSTOM_PLAYER_ERR_FRAME_HELD = -7,
  FLASH_CUSTOM_PLAYER_ERR_INTERNAL = -8
} FlashCustomPlayerStatus;

typedef enum FlashCustomPlayerState {
  FLASH_CUSTOM_PLAYER_STATE_EMPTY = 0,
  FLASH_CUSTOM_PLAYER_STATE_LOADING = 1,
  FLASH_CUSTOM_PLAYER_STATE_READY = 2,
  FLASH_CUSTOM_PLAYER_STATE_PLAYING = 3,
  FLASH_CUSTOM_PLAYER_STATE_PAUSED = 4,
  FLASH_CUSTOM_PLAYER_STATE_ENDED = 5,
  FLASH_CUSTOM_PLAYER_STATE_STOPPED = 6,
  FLASH_CUSTOM_PLAYER_STATE_CLOSED = 7,
  FLASH_CUSTOM_PLAYER_STATE_ERROR = 8
} FlashCustomPlayerState;

/*
 * Frame layout is packed RGBA (stride >= width * 4). data points into the
 * player-owned frame and stays valid until release_frame or destroy.
 */
typedef struct FlashCustomFrameInfo {
  uint32_t width;
  uint32_t height;
  uint32_t stride;
  uint64_t serial;
  double pts_ms;
  double duration_ms;
  const uint8_t* data;
  size_t data_len;
} FlashCustomFrameInfo;

/*
 * Passing NULL for config uses defaults. Zero fields use defaults:
 * ffmpeg_bin = "ffmpeg", ring_capacity = 8, max_width/max_height = unlimited
 * (up to the engine's built-in 16384 pixel dimension limit).
 * extra_args passed to load is a whitespace-separated list of trusted FFmpeg
 * input/global options inserted before "-i"; NULL or empty means none.
 */
typedef struct FlashCustomPlayerConfig {
  const char* ffmpeg_bin;
  uint32_t ring_capacity;
  uint32_t max_width;
  uint32_t max_height;
} FlashCustomPlayerConfig;

uint32_t flash_custom_player_abi_version(void);

FlashCustomPlayer* flash_custom_player_create(
    const FlashCustomPlayerConfig* config);
void flash_custom_player_destroy(FlashCustomPlayer* player);

int32_t flash_custom_player_load(FlashCustomPlayer* player,
                                    const char* source,
                                    const char* extra_args);
int32_t flash_custom_player_play(FlashCustomPlayer* player);
int32_t flash_custom_player_pause(FlashCustomPlayer* player);
int32_t flash_custom_player_stop(FlashCustomPlayer* player);
int32_t flash_custom_player_seek(FlashCustomPlayer* player,
                                    double position_ms);
int32_t flash_custom_player_set_rate(FlashCustomPlayer* player,
                                        double rate);
int32_t flash_custom_player_set_volume(FlashCustomPlayer* player,
                                          double volume);
int32_t flash_custom_player_close(FlashCustomPlayer* player);

/*
 * Non-blocking, single-consumer frame access over the bounded ring.
 * Returns 1 and fills out when a frame newer than the last delivered serial
 * is in the ring, 0 when no new frame is available (out is zeroed), or a
 * negative status on error. Only one frame may be held at a time; call
 * flash_custom_player_release_frame before acquiring another.
 */
int32_t flash_custom_player_acquire_frame(
    FlashCustomPlayer* player, FlashCustomFrameInfo* out);
void flash_custom_player_release_frame(FlashCustomPlayer* player);

int32_t flash_custom_player_state(FlashCustomPlayer* player);
const char* flash_custom_player_state_name(int32_t state);
double flash_custom_player_position_ms(FlashCustomPlayer* player);
double flash_custom_player_duration_ms(FlashCustomPlayer* player);
double flash_custom_player_rate(FlashCustomPlayer* player);
double flash_custom_player_volume(FlashCustomPlayer* player);

/*
 * Returns an empty string when there is no error. The returned pointer stays
 * valid until the next call on the same player or destroy.
 */
const char* flash_custom_player_last_error(FlashCustomPlayer* player);

#ifdef __cplusplus
}
#endif

#endif
