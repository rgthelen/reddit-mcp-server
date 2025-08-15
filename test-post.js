#!/usr/bin/env node

// Test posting functionality
require('dotenv').config();
const { initializeRedditClient } = require('./build/client/reddit-client.js');

async function testPosting() {
  console.log('🔧 Initializing Reddit client...');
  
  const client = initializeRedditClient({
    clientId: process.env.REDDIT_CLIENT_ID,
    clientSecret: process.env.REDDIT_CLIENT_SECRET,
    userAgent: `RedditMCPServer/1.0.0 by ${process.env.REDDIT_USERNAME}`,
    username: process.env.REDDIT_USERNAME,
    password: process.env.REDDIT_PASSWORD,
  });

  try {
    console.log('\n🔐 Authenticating with Reddit...');
    await client.authenticate();
    console.log('✅ Authentication successful!\n');

    // Test creating a post
    console.log('📝 Creating test post to r/test...');
    const testPost = await client.createPost(
      'test',
      'Test Post from Reddit MCP Server',
      'This is a test post created via the Reddit MCP Server. Testing the OAuth flow and /api/submit endpoint.\n\n*Posted via Reddit API + MCP Server*',
      true
    );
    
    console.log('✅ Post created successfully!');
    console.log(`   ID: ${testPost.id}`);
    console.log(`   URL: ${testPost.url}`);
    console.log(`   Permalink: https://reddit.com${testPost.permalink}`);
    
    // Test replying to the post
    console.log('\n💬 Testing reply to post...');
    const reply = await client.replyToPost(
      testPost.id,
      'This is a test comment from the Reddit MCP Server!'
    );
    
    console.log('✅ Reply posted successfully!');
    console.log(`   Comment ID: ${reply.id}`);
    console.log(`   Permalink: https://reddit.com${reply.permalink}`);
    
    console.log('\n🎉 All tests passed! The Reddit MCP Server is working correctly.');
    
  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
    }
    process.exit(1);
  }
}

testPosting();