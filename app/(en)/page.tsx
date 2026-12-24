import { Home } from "@/components/home";

// The address without a language is what people share. Someone whose phone speaks another of our languages gets that page at once.
// Coming from our own pages means the visitor chose English, so nothing happens; robots stay too. `from` keeps the source for the statistics.
const toOwnLanguage = `(function(){try{var h=location,r=(document.referrer||"").split("/")[2]||"";if(r===h.host||/bot|crawl|spider|preview/i.test(navigator.userAgent))return;var l=navigator.languages||[navigator.language];for(var i=0;i<l.length;i++){var x=String(l[i]).slice(0,2).toLowerCase();if(x==="en")return;if(["ru","kk","de","fr","sk","cs"].indexOf(x)>=0){h.replace("/"+x+"/"+h.search+(r?(h.search?"&":"?")+"from="+encodeURIComponent(r):"")+h.hash);return}}}catch(e){}})()`;

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: toOwnLanguage }} />
      <Home lang="en" />
    </>
  );
}
