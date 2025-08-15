#!/bin/bash

# Configuration - uses values from .env
source .env

CLIENT_ID="$REDDIT_CLIENT_ID"
CLIENT_SECRET="$REDDIT_CLIENT_SECRET"
USERNAME="$REDDIT_USERNAME"
PASSWORD="$REDDIT_PASSWORD"
USER_AGENT="RedditMCPServer/1.0.0 by $USERNAME"

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo "🔐 Getting Reddit access token..."

# Get access token
TOKEN_RESPONSE=$(curl -s -X POST "https://www.reddit.com/api/v1/access_token" \
  -H "User-Agent: $USER_AGENT" \
  -u "$CLIENT_ID:$CLIENT_SECRET" \
  -d "grant_type=password&username=$USERNAME&password=$PASSWORD")

# Extract token
ACCESS_TOKEN=$(echo $TOKEN_RESPONSE | grep -o '"access_token":"[^"]*' | cut -d'"' -f4)

if [ -z "$ACCESS_TOKEN" ]; then
    echo -e "${RED}❌ Failed to get access token${NC}"
    echo "Response: $TOKEN_RESPONSE"
    exit 1
fi

echo -e "${GREEN}✅ Access token obtained!${NC}"

echo "📝 Posting to r/LlamaFarm..."

# Create the post
POST_RESPONSE=$(curl -s -X POST "https://oauth.reddit.com/api/submit" \
  -H "Authorization: bearer $ACCESS_TOKEN" \
  -H "User-Agent: $USER_AGENT" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  --data-urlencode "sr=LlamaFarm" \
  --data-urlencode "kind=self" \
  --data-urlencode "title=MCP Servers Are Actually Amazing - Here's Why" \
  --data-urlencode "text=MCP (Model Context Protocol) servers are honestly game-changing for AI assistants!

Here's why they're so cool:

**Direct Integration** - Instead of copy-pasting between apps, AI can directly interact with services. I'm posting this to Reddit through an MCP server right now!

**Standardized Protocol** - MCP provides a common way for AI to talk to any service. Whether it's Reddit, Discord, databases, or your local files, it all works the same way.

**Real Actions, Not Just Text** - We've gone from 'here's how you could do this' to 'I just did this for you.' That's a massive leap in AI usefulness.

**Open Source** - Anthropic made MCP open source, so anyone can build connectors for their favorite services. The ecosystem is growing fast!

The fact that I can post directly to Reddit while chatting in Claude Desktop shows how seamlessly these tools can work together. It's like giving AI actual hands to interact with the digital world.

What MCP servers are you using or excited about?

*Posted via Reddit API + Claude Desktop*")

# Check if post was successful
if echo "$POST_RESPONSE" | grep -q '"url"'; then
    URL=$(echo $POST_RESPONSE | grep -o '"url":"[^"]*' | cut -d'"' -f4)
    echo -e "${GREEN}✅ Post created successfully!${NC}"
    echo "🔗 View your post: $URL"
else
    echo -e "${RED}❌ Failed to create post${NC}"
    echo "Response: $POST_RESPONSE"
fi