function runSimulation(type) {

    let blocks = document.getElementById("blocksInput").value
        .split(",").map(Number);

    let processes = document.getElementById("processInput").value
        .split(",").map(Number);

    let originalBlocks = [...blocks];
    let allocation = new Array(processes.length).fill(-1);

    for (let i = 0; i < processes.length; i++) {

        let index = -1;

        if (type === "first") {
            for (let j = 0; j < blocks.length; j++) {
                if (blocks[j] >= processes[i]) {
                    index = j;
                    break;
                }
            }
        }

        else if (type === "best") {
            for (let j = 0; j < blocks.length; j++) {
                if (blocks[j] >= processes[i]) {
                    if (index === -1 || blocks[j] < blocks[index]) {
                        index = j;
                    }
                }
            }
        }

        else if (type === "worst") {
            for (let j = 0; j < blocks.length; j++) {
                if (blocks[j] >= processes[i]) {
                    if (index === -1 || blocks[j] > blocks[index]) {
                        index = j;
                    }
                }
            }
        }

        if (index !== -1) {
            allocation[i] = index;
            blocks[index] -= processes[i];
        }
    }

    displayResult(processes, originalBlocks, allocation, blocks, type);
}

function displayResult(processes, originalBlocks, allocation, remainingBlocks, type) {

    let output = `<h2>${type.toUpperCase()} FIT RESULT</h2>`;

    output += `<table>
                <tr>
                    <th>Process No</th>
                    <th>Process Size (KB)</th>
                    <th>Allocated Block</th>
                </tr>`;

    for (let i = 0; i < processes.length; i++) {
        output += `<tr>
                    <td>P${i+1}</td>
                    <td>${processes[i]}</td>
                    <td>${allocation[i] !== -1 ? "Block " + (allocation[i]+1) : "Not Allocated"}</td>
                   </tr>`;
    }

    output += `</table>`;

    let externalFragmentation = remainingBlocks.reduce((a,b) => a+b, 0);

    output += `<h3>Total External Fragmentation: ${externalFragmentation} KB</h3>`;

    output += `<div class="memory-visual">`;

    for (let i = 0; i < remainingBlocks.length; i++) {
        output += `<div class="block" style="background:#${Math.floor(Math.random()*16777215).toString(16)}">
                   Block ${i+1}<br>
                   Remaining: ${remainingBlocks[i]} KB
                   </div>`;
    }

    output += `</div>`;

    document.getElementById("outputSection").innerHTML = output;
}
