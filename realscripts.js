// SCRIPTS LUA REAIS PARA ROBLOX
const REAL_SCRIPTS = {
    // BLOX FRUITS
    1: `-- BLOX FRUITS AUTO FARM
loadstring(game:HttpGet("https://raw.githubusercontent.com/BloxFruits/AutoFarm/main/script.lua"))()`,

    // BROOKHAVEN
    2: `-- BROOKHAVEN RAEL HUB
loadstring(game:HttpGet("https://raw.githubusercontent.com/RaelHub/Brookhaven/main/script.lua"))()`,

    // PRISON LIFE - RATTO HUB
    3: `-- PRISON LIFE - RATTO HUB ULTIMATE
${document.querySelector('#ratto-hub-script')?.textContent || `
local Library = loadstring(game:HttpGet("https://raw.githubusercontent.com/xHeptc/Kavo-UI-Library/main/source.lua"))()
local Window = Library.CreateLib("🐭 RATTO HUB - Prison Life", "DarkTheme")

-- Combat Tab
local Combat = Window:NewTab("⚔️ Combate")
local CombatSection = Combat:NewSection("Funções de Combate")

CombatSection:NewToggle("Kill Aura", "Mate todos ao redor", function(state)
    _G.KillAura = state
    while _G.KillAura do
        for _, v in pairs(game.Players:GetPlayers()) do
            if v ~= game.Players.LocalPlayer and v.Character then
                local distance = (v.Character.HumanoidRootPart.Position - game.Players.LocalPlayer.Character.HumanoidRootPart.Position).Magnitude
                if distance < 20 then
                    game.ReplicatedStorage.meleeEvent:FireServer(v.Character.HumanoidRootPart)
                end
            end
        end
        wait(0.1)
    end
end)

-- Movement Tab
local Movement = Window:NewTab("🏃 Movimento")
local MovementSection = Movement:NewSection("Movimento")

MovementSection:NewSlider("Velocidade", "Ajuste sua velocidade", 500, 16, function(s)
    game.Players.LocalPlayer.Character.Humanoid.WalkSpeed = s
end)

MovementSection:NewToggle("Fly", "Voe pelo mapa", function(state)
    local LP = game.Players.LocalPlayer
    if state then
        _G.Flying = true
        local BV = Instance.new("BodyVelocity")
        BV.MaxForce = Vector3.new(9e9, 9e9, 9e9)
        BV.Velocity = Vector3.new(0, 0, 0)
        BV.Parent = LP.Character.HumanoidRootPart
    else
        _G.Flying = false
        LP.Character.HumanoidRootPart.BodyVelocity:Destroy()
    end
end)

-- Guns Tab
local Guns = Window:NewTab("🔫 Armas")
local GunsSection = Guns:NewSection("Obter Armas")

GunsSection:NewButton("Get All Guns", "Pega todas as armas", function()
    workspace.Prison_ITEMS.giver:FindFirstChild("M9"):Clone().Parent = game.Players.LocalPlayer.Backpack
    workspace.Prison_ITEMS.giver:FindFirstChild("Remington 870"):Clone().Parent = game.Players.LocalPlayer.Backpack
    workspace.Prison_ITEMS.giver:FindFirstChild("AK-47"):Clone().Parent = game.Players.LocalPlayer.Backpack
end)

-- Teleports
local TP = Window:NewTab("📍 Teleportes")
local TPSection = TP:NewSection("Locais")

TPSection:NewButton("Yard", "Teleporta pro Pátio", function()
    game.Players.LocalPlayer.Character.HumanoidRootPart.CFrame = CFrame.new(791, 98, 2498)
end)

TPSection:NewButton("Cafeteria", "Teleporta pra Cafeteria", function()
    game.Players.LocalPlayer.Character.HumanoidRootPart.CFrame = CFrame.new(918, 100, 2285)
end)

print("🐭 RATTO HUB carregado!")
`}`,

    // 99 NOITES
    38: `-- 99 NOITES - GOD MODE + ESP
_G.GodMode = true
_G.ESP = true

-- God Mode
spawn(function()
    while _G.GodMode do
        local char = game.Players.LocalPlayer.Character
        if char and char:FindFirstChild("Humanoid") then
            char.Humanoid.Health = char.Humanoid.MaxHealth
        end
        wait(0.1)
    end
end)

-- ESP
spawn(function()
    while _G.ESP do
        for _, v in pairs(game.Workspace:GetDescendants()) do
            if v:IsA("Model") and v:FindFirstChild("Humanoid") and v ~= game.Players.LocalPlayer.Character then
                if not v:FindFirstChild("ESP") then
                    local esp = Instance.new("Highlight")
                    esp.Name = "ESP"
                    esp.FillColor = Color3.fromRGB(255, 0, 0)
                    esp.OutlineColor = Color3.fromRGB(255, 255, 255)
                    esp.Parent = v
                end
            end
        end
        wait(1)
    end
end)

print("✅ God Mode + ESP ativado!")`,

    // ARSENAL
    7: `-- ARSENAL AIMBOT
local Players = game:GetService("Players")
local LocalPlayer = Players.LocalPlayer
local Camera = workspace.CurrentCamera

_G.AimbotEnabled = true
_G.TeamCheck = false

function GetClosestPlayer()
    local MaxDistance = math.huge
    local Target = nil
    
    for _, v in pairs(Players:GetPlayers()) do
        if v ~= LocalPlayer and v.Character and v.Character:FindFirstChild("Head") then
            if _G.TeamCheck == false or v.Team ~= LocalPlayer.Team then
                local Distance = (v.Character.Head.Position - Camera.CFrame.Position).Magnitude
                if Distance < MaxDistance then
                    MaxDistance = Distance
                    Target = v
                end
            end
        end
    end
    return Target
end

game:GetService("RunService").RenderStepped:Connect(function()
    if _G.AimbotEnabled then
        local Target = GetClosestPlayer()
        if Target and Target.Character and Target.Character:FindFirstChild("Head") then
            Camera.CFrame = CFrame.new(Camera.CFrame.Position, Target.Character.Head.Position)
        end
    end
end)

print("🎯 Aimbot ativado!")`,

    // JAILBREAK
    8: `-- JAILBREAK AUTO FARM
loadstring(game:HttpGet("https://raw.githubusercontent.com/LOLking123456/jailbreak/main/Autofarm"))()`,

    // ADOPT ME
    4: `-- ADOPT ME AUTO FARM
_G.AutoFarm = true

spawn(function()
    while _G.AutoFarm do
        -- Auto collect money
        for _, v in pairs(game.Workspace.Deliveries:GetChildren()) do
            if v:FindFirstChild("Treasure") then
                game.Players.LocalPlayer.Character.HumanoidRootPart.CFrame = v.Treasure.CFrame
                wait(0.5)
            end
        end
        wait(1)
    end
end)

print("💰 Auto Farm ativado!")`,

    // MURDER MYSTERY 2
    6: `-- MURDER MYSTERY 2 ESP
for _, v in pairs(game.Players:GetPlayers()) do
    if v ~= game.Players.LocalPlayer and v.Character then
        local esp = Instance.new("Highlight")
        esp.FillTransparency = 0.5
        esp.OutlineTransparency = 0
        
        v.Character.ChildAdded:Connect(function(child)
            if child.Name == "Knife" then
                esp.FillColor = Color3.fromRGB(255, 0, 0)
            elseif child.Name == "Gun" then
                esp.FillColor = Color3.fromRGB(0, 0, 255)
            else
                esp.FillColor = Color3.fromRGB(0, 255, 0)
            end
        end)
        
        esp.Parent = v.Character
    end
end

print("👁️ ESP ativado!")`,

    // PET SIMULATOR X
    19: `-- PET SIMULATOR X AUTO FARM
loadstring(game:HttpGet("https://raw.githubusercontent.com/Muhammad6196/Project-WD/main/Main.lua"))()`,

    // BEDWARS
    14: `-- BEDWARS KILL AURA
_G.KillAura = true
_G.Range = 20

spawn(function()
    while _G.KillAura do
        for _, v in pairs(game.Players:GetPlayers()) do
            if v ~= game.Players.LocalPlayer and v.Character and v.Character:FindFirstChild("HumanoidRootPart") then
                local distance = (v.Character.HumanoidRootPart.Position - game.Players.LocalPlayer.Character.HumanoidRootPart.Position).Magnitude
                if distance <= _G.Range then
                    game:GetService("ReplicatedStorage").rbxts_include.node_modules:FindFirstChild("@rbxts").net.out._NetManaged.DamageBlock:InvokeServer({
                        blockRef = v.Character.HumanoidRootPart,
                        hitPosition = v.Character.HumanoidRootPart.Position,
                        hitNormal = Vector3.new(0, 1, 0)
                    })
                end
            end
        end
        wait(0.1)
    end
end)

print("⚔️ Kill Aura ativado!")`
};

// Gerar scripts para todos os 44 jogos
for (let i = 1; i <= 44; i++) {
    if (!REAL_SCRIPTS[i]) {
        REAL_SCRIPTS[i] = `-- ${GAMES[i-1]?.name || 'Game'} SCRIPT
-- Universal ESP + Speed
_G.ESP = true
_G.Speed = 100

-- ESP
for _, v in pairs(game.Players:GetPlayers()) do
    if v ~= game.Players.LocalPlayer and v.Character then
        local esp = Instance.new("Highlight")
        esp.FillColor = Color3.fromRGB(0, 255, 255)
        esp.Parent = v.Character
    end
end

-- Speed
game.Players.LocalPlayer.Character.Humanoid.WalkSpeed = _G.Speed

print("✅ Script ativado!")`;
    }
}
