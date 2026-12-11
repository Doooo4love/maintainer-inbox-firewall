const {evaluate}=require('./rules');
async function main(){
 const token=process.env.GITHUB_TOKEN,repo=process.env.GITHUB_REPOSITORY;
 const event=require(process.env.GITHUB_EVENT_PATH);
 const item=event.pull_request||event.issue; if(!item)return;
 const [owner,name]=repo.split('/');
 const headers={Authorization:`Bearer ${token}`,Accept:'application/vnd.github+json'};
 const res=await fetch(`https://api.github.com/repos/${owner}/${name}/issues?state=open&per_page=100`,{headers});
 const recent=(await res.json()).map(x=>({number:x.number,title:x.title,author:x.user.login,created_at:x.created_at}));
 const actions=evaluate({item:{number:item.number,title:item.title,body:item.body,author:item.user.login},recent,config:{maxPerDay:+process.env.MAX_PER_DAY||3,requireAiDisclosure:process.env.REQUIRE_AI_DISCLOSURE==='true'}});
 for(const a of actions){
  await fetch(`https://api.github.com/repos/${owner}/${name}/issues/${item.number}/labels`,{method:'POST',headers,body:JSON.stringify({labels:[a.label]})});
  console.log(a.label,a.reason);
 }
}
main().catch(e=>{console.error(e);process.exit(1)});
