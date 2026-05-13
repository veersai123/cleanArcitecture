const layerInfo = {
    entities: {
        title: "Entities (Layer 1 - Core)",
        text: "Yeh sabse andar ka layer hai. Isme humare business ke main objects hote hain jaise User, Product. <br><br><b>Analogy:</b> Restaurant ki recipe. Ise fark nahi padta ki waiter kaun hai ya gas kis company ki hai.",
        rules: [
            "Pure Javascript classes",
            "No dependencies on outer layers",
            "Contains core business logic (e.g. canAfford, isAvailable)"
        ]
    },
    usecases: {
        title: "Use Cases (Layer 2)",
        text: "Yeh layer application ke specific kaam (features) karti hai, jaise 'Buy Product'. Yeh Entities ko control karti hai. <br><br><b>Analogy:</b> Restaurant ka Chef. Chef recipe (Entity) ko padhta hai aur khana banata hai.",
        rules: [
            "Orchestrates entities",
            "Depends ONLY on Entities",
            "Defines interfaces for repositories (e.g., OrderRepository)"
        ]
    },
    adapters: {
        title: "Interface Adapters (Layer 3)",
        text: "Yeh layer Controllers aur Presenters ka ghar hai. Yeh bahar se aane wale data (HTTP req) ko Use Cases ke samajhne layk banati hai. <br><br><b>Analogy:</b> Restaurant ka Waiter. Customer (Web) se order leta hai aur Chef (Use Case) ko batata hai.",
        rules: [
            "Extracts body from req, sends to Use Case",
            "Formats response for the user",
            "No business logic here!"
        ]
    },
    frameworks: {
        title: "Frameworks & Drivers (Layer 4)",
        text: "Yeh sabse bahar ka layer hai. Database, Express.js, UI, Third-party APIs sab yahan hote hain. <br><br><b>Analogy:</b> Restaurant ki building, tables, aur menu card.",
        rules: [
            "Kept at the boundary",
            "Can be swapped easily (e.g., change array to MongoDB)",
            "Details reside here"
        ]
    }
};

// Layer Click Handling
document.querySelectorAll('.circle').forEach(circle => {
    circle.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent triggering parent circles
        const layer = circle.getAttribute('data-layer');
        const info = layerInfo[layer];
        
        const infoPanel = document.getElementById('infoPanel');
        infoPanel.innerHTML = `
            <h2>${info.title}</h2>
            <p>${info.text}</p>
            <ul>
                ${info.rules.map(rule => `<li>${rule}</li>`).join('')}
            </ul>
        `;
    });
});

// API Call Handling
const mockData = {
    user: { id: 1, name: "Rahul", balance: 500 },
    product: { id: 101, name: "Headphones", price: 200, stock: 5 }
};

async function callApi(endpoint) {
    const resultBox = document.getElementById('apiResult');
    resultBox.innerText = "Calling API...";
    
    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(mockData)
        });
        
        const data = await response.json();
        resultBox.innerText = JSON.stringify(data, null, 2);
    } catch (error) {
        resultBox.innerText = "Error: " + error.message;
    }
}

document.getElementById('btnGood').addEventListener('click', () => callApi('/api/good/buy'));
document.getElementById('btnBad').addEventListener('click', () => callApi('/api/bad/bad-buy'));
