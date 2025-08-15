#!/usr/bin/env node

// Test edit functionality
require('dotenv').config();
const { initializeRedditClient } = require('./build/client/reddit-client.js');

async function testEditFunctionality() {
  console.log('🔧 Testing Reddit Edit Functionality\n');
  console.log('=' .repeat(50));
  
  const client = initializeRedditClient({
    clientId: process.env.REDDIT_CLIENT_ID,
    clientSecret: process.env.REDDIT_CLIENT_SECRET,
    userAgent: `RedditMCPServer/1.0.0 by ${process.env.REDDIT_USERNAME}`,
    username: process.env.REDDIT_USERNAME,
    password: process.env.REDDIT_PASSWORD,
  });

  try {
    // Authenticate
    console.log('\n1️⃣  Authenticating with Reddit...');
    await client.authenticate();
    console.log('   ✅ Authentication successful!');

    // Create initial post
    console.log('\n2️⃣  Creating initial post to r/test...');
    const initialContent = 'This is the ORIGINAL content of my test post.\n\nIt will be edited shortly to demonstrate the edit functionality.';
    
    const post = await client.createPost(
      'test',
      'Test Edit Functionality - MCP Server',
      initialContent,
      true
    );
    
    console.log('   ✅ Post created successfully!');
    console.log(`   📍 Post ID: ${post.id}`);
    console.log(`   🔗 URL: ${post.url}`);
    console.log(`   📝 Original content: "${initialContent.substring(0, 50)}..."`);
    
    // Wait a moment
    console.log('\n   ⏳ Waiting 2 seconds before editing...');
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Edit the post
    console.log('\n3️⃣  Editing the post with new content...');
    const editedContent = 'This is the EDITED content of my test post! ✏️\n\n**The edit was successful!**\n\nOriginal content has been replaced.\n\n*Edited via Reddit MCP Server API*\n\nEdit timestamp: ' + new Date().toISOString();
    
    const editedPost = await client.editPost(post.id, editedContent);
    
    console.log('   ✅ Post edited successfully!');
    console.log(`   📝 New content: "${editedContent.substring(0, 50)}..."`);
    
    // Create a comment
    console.log('\n4️⃣  Adding a comment to the post...');
    const comment = await client.replyToPost(
      post.id,
      'This is the original comment that will be edited.'
    );
    
    console.log('   ✅ Comment posted successfully!');
    console.log(`   📍 Comment ID: ${comment.id}`);
    
    // Wait a moment
    console.log('\n   ⏳ Waiting 2 seconds before editing comment...');
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Edit the comment
    console.log('\n5️⃣  Editing the comment...');
    const editedComment = await client.editComment(
      comment.id,
      'This comment has been EDITED! 📝\n\nThe edit functionality works for comments too!\n\n*Edited at: ' + new Date().toLocaleTimeString() + '*'
    );
    
    console.log('   ✅ Comment edited successfully!');
    
    // Summary
    console.log('\n' + '=' .repeat(50));
    console.log('🎉 All edit tests passed successfully!\n');
    console.log('Summary:');
    console.log(`  • Created post: ${post.id}`);
    console.log(`  • Edited post content`);
    console.log(`  • Created comment: ${comment.id}`);
    console.log(`  • Edited comment content`);
    console.log(`\n📍 View the edited post at:`);
    console.log(`   ${post.url}`);
    
  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
    }
    process.exit(1);
  }
}

testEditFunctionality();