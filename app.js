const THEME_CLASSES = {
    blue: {
        border: "hover:border-blue-500/50",
        glow: "bg-blue-500/10",
        icon: "text-blue-400 group-hover:text-blue-300"
    },
    cyan: {
        border: "hover:border-cyan-500/50",
        glow: "bg-cyan-500/10",
        icon: "text-cyan-400 group-hover:text-cyan-300"
    },
    amber: {
        border: "hover:border-amber-500/50",
        glow: "bg-amber-500/10",
        icon: "text-amber-400 group-hover:text-amber-300"
    },
    purple: {
        border: "hover:border-purple-500/50",
        glow: "bg-purple-500/10",
        icon: "text-purple-400 group-hover:text-purple-300"
    },
    yellow: {
        border: "hover:border-yellow-500/50",
        glow: "bg-yellow-500/10",
        icon: "text-yellow-400 group-hover:text-yellow-300"
    },
    emerald: {
        border: "hover:border-emerald-500/50",
        glow: "bg-emerald-500/10",
        icon: "text-emerald-400 group-hover:text-emerald-300"
    }
};

function renderTools() {
    const grid = document.getElementById("toolGrid");
    if (!grid) return;

    const latestUpdate = UPDATES_DATA.find(u => u.isLatest) || UPDATES_DATA[0];

    grid.innerHTML = TOOLS_DATA.map(tool => {
        const theme = THEME_CLASSES[tool.theme] || THEME_CLASSES.blue;
        const innerHtml = `
            <div class="absolute inset-0 ${theme.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div class="relative z-10">
                <svg class="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 ${theme.icon} transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    ${tool.icon}
                </svg>
                <span class="text-base sm:text-lg md:text-xl font-bold leading-tight text-slate-200 group-hover:text-white">
                    ${tool.titleLine1}<br>${
                        tool.isUpdateModal && latestUpdate
                            ? `<span class="text-sm sm:text-base text-emerald-400/80 group-hover:text-emerald-300 mt-1 block">${latestUpdate.date}</span>`
                            : tool.titleLine2
                    }
                </span>
            </div>
        `;

        if (tool.isUpdateModal) {
            return `
                <button type="button" onclick="openUpdateModal()"
                    class="tool-button aspect-square flex flex-col items-center justify-center p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 ${theme.border} group text-center relative overflow-hidden cursor-pointer">
                    ${innerHtml}
                </button>
            `;
        }

        return `
            <a href="${tool.url}" target="_blank" rel="noopener noreferrer"
                class="tool-button aspect-square flex flex-col items-center justify-center p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 ${theme.border} group text-center no-underline relative overflow-hidden">
                ${innerHtml}
            </a>
        `;
    }).join("");
}

function renderUpdates() {
    const list = document.getElementById("updateList");
    if (!list) return;

    list.innerHTML = UPDATES_DATA.map(item => `
        <a href="${item.url}" target="_blank" rel="noopener noreferrer"
            class="flex items-center justify-between p-4 rounded-xl ${
                item.isLatest
                    ? "bg-slate-800/80 border border-slate-700/80 hover:border-emerald-500/60"
                    : "bg-slate-800/60 border border-slate-700/60 hover:border-emerald-500/40"
            } hover:bg-slate-800 transition-all no-underline group">
            <div>
                ${item.isLatest ? '<span class="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 mb-1">最新</span>' : ""}
                <div class="text-base font-bold ${item.isLatest ? "text-slate-100" : "text-slate-200"} group-hover:text-emerald-300 transition-colors">
                    ${item.title}
                </div>
            </div>
            <svg class="w-5 h-5 ${item.isLatest ? "text-slate-400" : "text-slate-500"} group-hover:text-emerald-300 group-hover:translate-x-0.5 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
        </a>
    `).join("");
}

const updateModal = document.getElementById("updateModal");

function openUpdateModal() {
    updateModal.classList.remove("hidden");
    updateModal.classList.add("flex");
}

function closeUpdateModal() {
    updateModal.classList.add("hidden");
    updateModal.classList.remove("flex");
}

function handleBackdropClick(event) {
    if (event.target === updateModal) {
        closeUpdateModal();
    }
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && updateModal && !updateModal.classList.contains("hidden")) {
        closeUpdateModal();
    }
});

renderTools();
renderUpdates();
