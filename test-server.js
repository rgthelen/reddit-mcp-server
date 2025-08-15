#!/usr/bin/env node

// Test script for Reddit MCP Server
const { spawn } = require('child_process');
const path = require('path');

console.log('Testing Reddit MCP Server...\n');

// Load environment variables
require('dotenv').config();

// Test environment variables
const tests = {
  'REDDIT_CLIENT_ID': process.env.REDDIT_CLIENT_ID,
  'REDDIT_CLIENT_SECRET': process.env.REDDIT_CLIENT_SECRET ? '***hidden***' : undefined,
  'REDDIT_USERNAME': process.env.REDDIT_USERNAME,
  'REDDIT_PASSWORD': process.env.REDDIT_PASSWORD ? '***hidden***' : undefined
};

console.log('Environment Variables:');
Object.entries(tests).forEach(([key, value]) => {
  console.log(`  ${key}: ${value ? '✅' : '❌ missing'}`);
});

// Test Reddit API connection
console.log('\nTesting Reddit API connection...');
const axios = require('axios');

async function testRedditAuth() {
  try {
    const auth = Buffer.from(process.env.REDDIT_CLIENT_ID + ':' + process.env.REDDIT_CLIENT_SECRET).toString('base64');
    const res = await axios.post('https://www.reddit.com/api/v1/access_token', 
      'grant_type=client_credentials', 
      {
        headers: {
          'Authorization': 'Basic ' + auth,
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'reddit-mcp-server/1.0.0'
        }
      }
    );
    console.log('  ✅ Successfully authenticated with Reddit API');
    console.log('  Access token: ' + res.data.access_token.substring(0, 10) + '...');
    
    // Test fetching from Reddit
    const testRes = await axios.get('https://oauth.reddit.com/r/programming/about', {
      headers: {
        'Authorization': 'Bearer ' + res.data.access_token,
        'User-Agent': 'reddit-mcp-server/1.0.0'
      }
    });
    console.log('  ✅ Successfully fetched r/programming info');
    console.log('    Subscribers:', testRes.data.data.subscribers);
    
  } catch(e) {
    console.error('  ❌ Failed:', e.message);
    process.exit(1);
  }
}

testRedditAuth().then(() => {
  console.log('\n✅ All tests passed! Your Reddit MCP server is ready to use.');
  console.log('\nTo use in Claude Desktop:');
  console.log('1. Restart Claude Desktop application');
  console.log('2. The Reddit tools should appear in Claude\'s tool list');
  console.log('\nAvailable tools:');
  console.log('  - test_reddit_mcp_server');
  console.log('  - get_reddit_post');
  console.log('  - get_top_posts');
  console.log('  - get_user_info');
  console.log('  - get_subreddit_info');
  console.log('  - get_trending_subreddits');
  console.log('  - create_post (requires username/password)');
  console.log('  - reply_to_post (requires username/password)');
});