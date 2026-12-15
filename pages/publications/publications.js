publications = [
    ["Georgia Institute Of Technology (2022 - present)",
        [
            "2026 - <b>Matthew Davis</b> and Benjamin Mikek. Extending Code Idiom Recognition to 100k+ Patterns via the OEIS. Poster, <i>2026 US LLVM Developers' Meeting</i>. <a href=\"https://llvm.org/devmtg/2026-10/\">Link</a>",
            "2025 - Salil Kamath, <b>Matthew Davis</b>, Jonathan Andreasen, Yatis Dodia, and Vijay Ganesh. Automated VNN solver configuration selection via deep reinforcement learning. In <i>International Symposium on AI Verification (SAIV)</i>. <a href=\"https://openreview.net/forum?id=PT9TETWLad\">Link</a>"
        ]
    ],
    ["Texas A&M University (2018 - 2022)",
        [
            "2022 - <b>Matthew Davis</b> and Dylan Theriot. Dynamatic: An OpenMP Race Detection Tool Combining Static and Dynamic Analysis. Undergraduate thesis, Texas A&M University. <a href=\"https://hdl.handle.net/1969.1/194411\">Link</a>"
        ]
    ]
]


document.addEventListener("DOMContentLoaded", function(event){
    publications.forEach(createHTMLContent);
});
  


function createHTMLContent(institute){
    content = ""
    content += "<h3>"+institute[0]+"</h3>"
    for(publication of institute[1]){
        content += "<p class = \"Citation\">"+publication+"</p>"
    }
    content+= "<br><hr>"
    document.body.innerHTML += content
}