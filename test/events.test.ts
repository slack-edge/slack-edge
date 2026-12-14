import { assert, test, describe } from "vitest";
import { AnySlackEvent, AppHomeOpenedEvent, AppMentionEvent, GenericMessageEvent, ManagedAppDeletedEvent } from "../src/index";

describe("Events", () => {
  test("app_mention", () => {
    const event: AppMentionEvent = {
      type: "app_mention",
      text: "<@U066C7XNE6M> hey",
      files: [
        {
          id: "F111",
          created: 1707806342,
          timestamp: 1707806342,
          name: "test.png",
          title: "test.png",
          mimetype: "image/png",
          filetype: "png",
          pretty_type: "PNG",
          user: "U03E94MK0",
          user_team: "T111",
          editable: false,
          size: 1312009,
          mode: "hosted",
          is_external: false,
          external_type: "",
          is_public: true,
          public_url_shared: false,
          display_as_bot: false,
          username: "",
          url_private: "https://files.slack.com/files-pri/T111-F111/test.png",
          url_private_download: "https://files.slack.com/files-pri/T111-F111/download/test.png",
          media_display_type: "unknown",
          thumb_64: "https://files.slack.com/files-tmb/T111-F111-test/test_64.png",
          thumb_80: "https://files.slack.com/files-tmb/T111-F111-test/test_80.png",
          thumb_360: "https://files.slack.com/files-tmb/T111-F111-test/test_360.png",
          thumb_360_w: 360,
          thumb_360_h: 262,
          thumb_480: "https://files.slack.com/files-tmb/T111-F111-test/test_480.png",
          thumb_480_w: 480,
          thumb_480_h: 350,
          thumb_160: "https://files.slack.com/files-tmb/T111-F111-test/test_160.png",
          thumb_720: "https://files.slack.com/files-tmb/T111-F111-test/test_720.png",
          thumb_720_w: 720,
          thumb_720_h: 525,
          thumb_800: "https://files.slack.com/files-tmb/T111-F111-test/test_800.png",
          thumb_800_w: 800,
          thumb_800_h: 583,
          thumb_960: "https://files.slack.com/files-tmb/T111-F111-test/test_960.png",
          thumb_960_w: 960,
          thumb_960_h: 700,
          thumb_1024: "https://files.slack.com/files-tmb/T111-F111-test/test_1024.png",
          thumb_1024_w: 1024,
          thumb_1024_h: 747,
          original_w: 1772,
          original_h: 1292,
          thumb_tiny: "xxx",
          permalink: "https://xxx.slack.com/files/U03E94MK0/F111/test.png",
          permalink_public: "https://slack-files.com/T111-F111-a0770c9e47",
          is_starred: false,
          has_rich_preview: false,
          file_access: "visible",
        },
      ],
      upload: false,
      user: "U03E94MK0",
      display_as_bot: false,
      ts: "1707806347.397809",
      blocks: [
        {
          type: "rich_text",
          block_id: "t9D3L",
          elements: [
            {
              type: "rich_text_section",
              elements: [
                {
                  type: "user",
                  user_id: "U066C7XNE6M",
                },
                {
                  type: "text",
                  text: " hey",
                },
              ],
            },
          ],
        },
      ],
      client_msg_id: "883e5317-28e3-4ef8-9385-b88343560de6",
      channel: "CHE2DUW5V",
      event_ts: "1707806347.397809",
    };
    assert.equal(event.type, "app_mention");
  });

  test("managed_app_deleted", () => {
    const event: ManagedAppDeletedEvent = {
      type: "managed_app_deleted",
      app_id: "A12345678",
      event_ts: "1757550000.000100",
    };
    const anyEvent: AnySlackEvent = event;
    assert.equal(anyEvent.type, "managed_app_deleted");
  });

  test("app context on app_home_opened and message events", () => {
    const homeOpened: AppHomeOpenedEvent = {
      type: "app_home_opened",
      user: "U012345ABCDE",
      channel: "D0123ABCDEF",
      tab: "messages",
      event_ts: "1782919931.619439",
      context: {
        entities: [
          {
            type: "slack#/types/message_context",
            value: { message_ts: "1782919931.619439", channel_id: "C01AB234CDE" },
            team_id: "T012345ABCDE",
          },
          { type: "slack#/types/channel_id", value: "C012345ABCDE", team_id: "T01A2B3C4D" },
        ],
      },
    };
    assert.equal(homeOpened.context?.entities?.length, 2);

    const message: GenericMessageEvent = {
      type: "message",
      subtype: undefined,
      user: "U012345ABCDEF",
      text: "What's the latest on agents?",
      app_context: {
        entities: [{ type: "slack#/types/channel_id", value: "C0123456ABC", team_id: "T0123ABCDEF" }],
      },
      channel: "D01ABCDEFG9",
      channel_type: "im",
      ts: "1782919931.619439",
      event_ts: "1782919931.619439",
    };
    assert.equal(message.app_context?.entities?.[0].value, "C0123456ABC");
  });
});
