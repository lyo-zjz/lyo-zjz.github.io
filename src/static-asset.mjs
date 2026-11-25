// Only startup-admitted static bytes reach this reader; request paths are never
// filesystem paths. Safari's MP4 loader needs real single-range responses.
export function staticAssetResponse(request,asset){
  if(!asset)return new Response(null,{status:404});
  let body=asset.body,status=200;
  const headers={'content-type':asset.type,...(asset.revision?{'x-vuelibre-ui-revision':asset.revision}:{})};
  if(asset.type==='video/mp4'){
    headers['accept-ranges']='bytes';
    const range=request.method==='GET'&&request.headers.get('range'),size=body.length;
    if(range){
      const match=/^bytes=(\d*)-(\d*)$/.exec(range);
      let start=NaN,end=NaN;
      if(match&&(match[1]||match[2])){
        if(match[1]){start=Number(match[1]);end=match[2]?Number(match[2]):size-1;}
        else{const length=Number(match[2]);start=Math.max(0,size-length);end=size-1;}
      }
      if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>=size||end<start){
        return new Response(null,{status:416,headers:{...headers,'content-range':`bytes */${size}`,'content-length':'0'}});
      }
      end=Math.min(end,size-1);body=body.subarray(start,end+1);status=206;
      headers['content-range']=`bytes ${start}-${end}/${size}`;
    }
  }
  headers['content-length']=String(body.length);
  return new Response(request.method==='HEAD'?null:body,{status,headers});
}
