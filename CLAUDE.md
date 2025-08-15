# Claude Desktop Setup for Reddit MCP Server

This guide will help you connect the Reddit MCP Server to Claude Desktop.

## Prerequisites

1. Claude Desktop App installed
2. Reddit MCP Server built and configured (see README.md)
3. Reddit API credentials ready

## Step 1: Locate Claude Desktop Config

Find your Claude Desktop configuration file:

- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`
- **Linux**: `~/.config/Claude/claude_desktop_config.json`

## Step 2: Add MCP Server Configuration

Add this to your `claude_desktop_config.json` file:

```json
{
  "mcpServers": {
    "reddit": {
      "command": "node",
      "args": ["/absolute/path/to/reddit-mcp-server/build/index.js"],
      "cwd": "/absolute/path/to/reddit-mcp-server",
      "env": {
        "REDDIT_CLIENT_ID": "your_reddit_client_id",
        "REDDIT_CLIENT_SECRET": "your_reddit_client_secret",
        "REDDIT_USERNAME": "your_reddit_username",
        "REDDIT_PASSWORD": "your_reddit_password"
      },
      "autoApprove": [
        "test_reddit_mcp_server",
        "get_reddit_post",
        "get_top_posts",
        "get_user_info",
        "get_subreddit_info",
        "get_trending_subreddits",
        "create_post",
        "reply_to_post",
        "edit_post",
        "edit_comment"
      ]
    }
  }
}
```

**Important**: Replace `/absolute/path/to/reddit-mcp-server` with the actual absolute path to your project directory.

## Step 3: Get Reddit API Credentials

1. Go to [Reddit App Preferences](https://www.reddit.com/prefs/apps)
2. Click "Create App" or "Create Another App"
3. Fill in the form:
   - **Name**: Your app name
   - **App type**: Select "script"
   - **Description**: Optional description
   - **About URL**: Can be blank
   - **Redirect URI**: Can be blank for script apps
4. Click "Create app"
5. Note the credentials:
   - **Client ID**: The string under your app name
   - **Client Secret**: The "secret" field

## Step 4: Update Configuration

Replace the placeholder values in your config:

```json
{
  "mcpServers": {
    "reddit": {
      "command": "node",
      "args": ["/Users/yourusername/reddit-mcp-server/build/index.js"],
      "cwd": "/Users/yourusername/reddit-mcp-server",
      "env": {
        "REDDIT_CLIENT_ID": "zWOv_3x2trcHjLIXyWYYAQ",
        "REDDIT_CLIENT_SECRET": "28wbI1fzrM8_Y_2nsfwhMRgHJHwSDw",
        "REDDIT_USERNAME": "your_actual_reddit_username",
        "REDDIT_PASSWORD": "your_actual_reddit_password"
      }
    }
  }
}
```

## Step 5: Restart Claude Desktop

1. Quit Claude Desktop completely
2. Restart the application
3. Open a new conversation

## Step 6: Test the Connection

Ask Claude:
```
"Test my Reddit connection"
```

If successful, Claude will confirm the Reddit MCP server is working.

## Available Commands

Once connected, you can ask Claude to:

- "Show me the top posts from r/MachineLearning"
- "Get information about the user spez"
- "What are the trending subreddits today?"
- "Create a post in r/test about MCP servers"
- "Reply to this Reddit post with my thoughts"

## Troubleshooting

### "MCP server failed to start"
- Check that the absolute paths are correct
- Ensure the project is built (`npm run build`)
- Verify your Reddit credentials are correct

### "Invalid credentials" errors
- Double-check your Reddit client ID and secret
- Ensure your username and password are correct
- Try creating a new Reddit app if issues persist

### "Rate limit" errors
- Reddit has rate limits - wait a few minutes before retrying
- Consider using a dedicated Reddit account for API access

## Security Notes

- Keep your Reddit credentials secure and never commit them to version control
- Use environment variables or secure config files for production
- Consider using a dedicated Reddit account for API access
- Be aware of Reddit's API rate limits and terms of service
