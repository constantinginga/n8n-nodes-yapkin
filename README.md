# n8n-nodes-yapkin

This is an n8n community node for [Yapkin](https://yapkin.app), the language app that gets you speaking. It saves words and phrases to your Yapkin flashcards, suggests meanings, lists your cards and counts what is due to review. You can also connect it to an AI Agent as a tool.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

[Installation](#installation) · [Credentials](#credentials) · [Operations](#operations) · [Usage](#usage) · [AI Agent tool](#use-as-an-ai-agent-tool) · [Compatibility](#compatibility) · [Resources](#resources)

## Installation

Follow the [community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n documentation.

In short: open **Settings > Community Nodes**, select **Install**, enter `n8n-nodes-yapkin` and confirm.

## Credentials

You need a Yapkin account and an API key.

1. Sign in to Yapkin in the app or at [learn.yapkin.app](https://learn.yapkin.app).
2. Open **Settings > API keys** and make a key. Keys start with `yk_live_`.
3. In n8n, create a **Yapkin API** credential and paste the key.

n8n tests the credential by reading your courses. You can revoke a key in Settings at any time.

## Operations

| Resource | Operation | What it does |
| --- | --- | --- |
| Flashcard | Save | Saves a word or phrase (up to 80 characters) with its English meaning (up to 120 characters). |
| Flashcard | Get Many | Lists your flashcards, soonest due first. Turn on **Return All** to follow every page. |
| Flashcard | Count Due | Counts the flashcards that are due to review now. |
| Meaning | Suggest | Suggests a short English meaning for a word or phrase, optionally using the sentence it came from. |
| Course | Get My Courses | Returns the course you are learning now and every course you can use. |

Every flashcard operation uses the course you are learning now. To pick another one, add **Course** under Additional Fields and paste an ID from **Course: Get My Courses**.

### Limits

Free accounts can save 10 flashcards a week and get 5 meaning suggestions a day. Yapkin Premium raises both. When a limit is reached the API returns an error and nothing is saved.

## Usage

### Save words from anywhere

1. Start from any trigger, such as a Telegram message, an RSS item or a Google Sheets row.
2. **Yapkin: Suggest** with `Word or Phrase` set to the text, and the sentence it came from as **Context**.
3. **Yapkin: Save** with `Word or Phrase` set to the same text and `Meaning` set to `{{ $json.meaning }}`.

Import [`examples/save-a-word.json`](examples/save-a-word.json) for a ready-made version, then select your credential on each Yapkin node.

### Daily review reminder

Use a **Schedule Trigger**, then **Yapkin: Count Due**, then an **If** node on `dueCount` to send yourself a message only when cards are waiting.

## Use as an AI Agent tool

The node can be attached to n8n's **AI Agent** node as a tool:

1. Add an **AI Agent** node and a chat model.
2. Under **Tools**, add **Yapkin Tool** and select your credential.
3. Choose the resource and operation, for example *Flashcard: Save*. To let the model fill a field, click the sparkle icon next to it (**Let the model define this parameter**).
4. Add a separate Yapkin Tool for each operation the agent needs.

Yapkin also has a remote MCP server at `https://mcp.yapkin.app/mcp` for agents that speak MCP.

## Compatibility

Built with `@n8n/node-cli` 0.54. The node uses n8n's declarative request style and has no runtime dependencies.

## Resources

- [Yapkin API documentation](https://yapkin.app/developers)
- [OpenAPI specification](https://yapkin.app/developers/openapi.json)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [Privacy](https://yapkin.app/privacy)
- Support: [contact@yapkin.app](mailto:contact@yapkin.app)

## Version history

See [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE.md)
