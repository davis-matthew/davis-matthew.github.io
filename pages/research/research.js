//Project:
//  Title
//  Image Path
//  Date Range
//  Advisor
//  Collaborators/Coworkers
//  Description
const projects = [
    [
        "Verified LLM-Based Code Translation",
        "../../resources/resilientai_pipeline-1.png width:75%;height:50%",
        "2024 - Present",
        "<a href=\"https://vganesh1.github.io/\">Dr. Vijay Ganesh</a>",
        "Zheming Jin, Swaroop Pophale, Keita Teranishi",
        "We leverage verifier feedback to fine-tune large language models and train embeddings to match semantically equivalent forms. During inference, a translation loop with validators provides feedback to guide repair. \
        <br><br>Tasks include: \
        <ul> \
            <li>Translating scientific software across languages and programming models with LLMs, using Lean formalizations to verify correctness</li> \
            <li>Extending LLVM loop idiom recognition to 100k+ loop patterns derived from the On-Line Encyclopedia of Integer Sequences (OEIS)</li> \
            <li>Using program analysis to generate loop invariants that speed up program verification</li> \
        </ul>"
    ],
    [
        "REGENT: Configuration Generation for Neural Network Verification",
        "../../resources/linearizenn-cactus-vbs.png width:75%;height:75%",
        "2024 - Present",
        "<a href=\"https://vganesh1.github.io/\">Dr. Vijay Ganesh</a>",
        "Salil Kamath, Jonathan Andreasen, Yatis Dodia",
        "Neural network (NN) verification tools such as <a href=\"https://github.com/Verified-Intelligence/alpha-beta-CROWN\">alpha-beta-CROWN</a> prove that a model's output specifications cannot be violated by a valid input. \
        We trained a reinforcement learning model on fuzzed NN instances that, given an instance, selects a per-instance configuration of verifier hyperparameters to minimize solve time, matching expert-tuned configurations."
    ],
    [
        "AIR: Arbalest Instrumentation Reduction for Hybrid OpenMP Data Mapping Violation Detection & Repair",
        "",
        "2022 - Present",
        "<a href=\"https://vsarkar.cc.gatech.edu/\">Dr. Vivek Sarkar</a>",
        "<a href=\"http://lechenyu.io/\">Lechen Yu</a>",
        "Arbalest is a dynamic analysis tool that detects OpenMP data mapping violations. \
        It instruments every memory access on both the host and the device, much of which is unnecessary. \
        We use compiler analysis to greatly reduce Arbalest's instrumentation by exploiting the OpenMP specification and the structure of the data mapping problem. \
        We further reduce overhead by instrumenting only the target regions flagged by OMPSanitizer's static analysis. \
        Finally, we use Arbalest and OMPMemOpt results to repair data mapping violations and eliminate redundant data movement."
    ],
    [
        "HPCTest: Detecting Cross-Backend Divergence Bugs in Scientific Computing Software",
        "../../resources/hpctest.png width:50%;height:65%",
        "2022 - 2024",
        "<a href=\"https://vsarkar.cc.gatech.edu/\">Dr. Vivek Sarkar</a>",
        "<a href=\"https://mmotwani.com/\">Manish Motwani</a>, Aakash Kulkarni, Ziyan Chen, Yunhan Qiao, Christopher Terrazas",
        "High-performance computing (HPC) applications that simulate real-world phenomena can exhibit divergent behavior when the same code runs on different backends, such as a CPU versus a GPU or one GPU versus another. \
        We combined LLM-based input generation, static analysis, guided fuzzing, and differential testing into an end-to-end bug-detection system that scales to large HPC and scientific computing codebases, \
        with fuzzer guidance driven by analysis of runtime values and execution patterns. This work is pending review for publication."
    ],
    [
        "Extending OpenRace for CUDA Race Detection",
        "",
        "2020 - 2021",
        "<a href=\"https://engineering.tamu.edu/cse/profiles/huang-jeff.html\">Dr. Jeff Huang</a>",
        "<a href=\"https://www.linkedin.com/in/the-brad-swain\">Brad Swain</a>, Coderrect Inc.",
        "The formerly open-source OpenRace static analysis tool is great at finding race conditions in programs using OpenMP constructs, std::thread, and pthreads. \
        However, not much had been done to account for races in OpenMP GPU Device constructs (target) or CUDA kernels. This project aimed to extend the OpenRace tool to be able to handle races within the offloaded kernels. \
        The OpenRace tool was not geared towards accurate modeling of the GPU's many layers of structure (kernel calls, warps, threads, cooperative groups). \
        Only a very basic but accurate starting model was implemented (CUDA 8 and earlier, before cooperative groups), which caught just a few constructed \"obvious\" races. \
        I also fixed flaws in OpenRace's OpenMP device-offload modeling, improving results on DataRaceBench. \
        This work was merged into the upstream OpenRace repository before the tool became private."
    ],
    [
        "Dynamatic OpenMP Race Detector",
        "../../resources/dynamatic_flowchart.png\" width:75%;height:75%",
        "2019 - 2020",
        "<a href=\"https://engineering.tamu.edu/cse/profiles/huang-jeff.html\">Dr. Jeff Huang</a>",
        "<a href=\"https://dylantheriot.com/#/\">Dylan Theriot</a>, Fatma Elsheimy",
        "Dynamatic is a hybrid static/dynamic analysis tool that detects data races in OpenMP programs by combining HPCRace static analysis with Google's ThreadSanitizer. \
        By leveraging overhead-reducing guided analysis from HPCRace and ThreadSanitizer's extremely low false positive rate, we retained all of HPCRace's true positives on the DataRaceBench benchmark while eliminating all of its false positives, without much extra computational overhead. \
        This work is published as an undergraduate thesis here: <a href = \"https://hdl.handle.net/1969.1/194411\">LINK</a>"
    ],
    [
        "NEO-UFO",
        "",
        "2019",
        "<a href=\"https://engineering.tamu.edu/cse/profiles/huang-jeff.html\">Dr. Jeff Huang</a>",
        "<a href=\"https://www.linkedin.com/in/yahui-sun\">Yahui Sun</a>, Matthew Chen, Andrew Chin, Andreas Tsouloupas",
        "<a href=\"https://dl.acm.org/doi/10.1145/3180155.3180225\">UFO</a> is a dynamic program analysis tool. \
        This tool finds use-after-free (UAF) bugs while Chromium is running through trace analysis with Google's ThreadSanitizer. \
        The goal is to have this tool run in the background and create a crash log/report to send the engineers whenever a user encounters one of these bugs. \
        We extended UFO to perform predictive analysis using the <a href=\"http://umathur3.web.engr.illinois.edu/papers/wcp-pldi2017.pdf\">WCP algorithm</a>. \
        I wrote an <a href = \"https://github.com/davis-matthew/NEO-SVF\">LLVM static analysis pass</a> to identify Chromium code regions unlikely to contain a UAF. \
        These regions were converted into ThreadSanitizer ignorelists to skip expensive tracing, reducing profiling overhead from ~11x to ~6-7x."
    ]
]

document.addEventListener("DOMContentLoaded", function(event){
    projects.forEach(createHTMLContent);
});
  


function createHTMLContent(research){
    content = ""
    content += 
    "<div class = \"Project\">\
        <p class = \"Project-Title\">"+research[0]+"</p>\
        <div class=\"Project-Body\" style=\"display:flex\">"
    if(research[1] != ""){ 
        const [imgPath, imgStyle] = research[1].split(' ', 2)
        content += "\
            <img class = \"Project-Image\" style=\"flex:1;"+imgStyle+"\" src=\""+imgPath+"\" alt=\""+research[0]+" Logo\"></img>"
    }
    content+="\
            <div style=\"flex:4\">\
                <p class = \"Project-Date\">"+research[2]+"</p>\
                <div style=\"display:flex\">\
                    <p class = \"Project-Advisor\">Advisor: "+research[3]+"</p>"
    if(research[4] != ""){
        content+= "\
                    <p class = \"Project-Coworkers\">Collaborators: "+research[4]+"</p>"
    }
    content+= "\
                </div>\
                <p class = \"Project-Description\">"+research[5]+"</p>\
            </div>\
        </div>\
    </div>\
    <hr>\
    "
    document.body.innerHTML += content
}