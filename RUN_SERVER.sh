#!/bin/bash

# Instrucciones para ejecutar el servidor en Linux/WSL

echo "========================================="
echo "    SERVIDOR REACT - Paper Dashboard    "
echo "========================================="
echo ""
echo "Ejecutando servidor de desarrollo..."
echo ""

# Limpiar cache e instalar dependencias
echo "1. Limpiando cache de npm..."
npm cache clean --force

echo ""
echo "2. Eliminando node_modules corruptos..."
rm -rf node_modules package-lock.json

echo ""
echo "3. Instalando dependencias (esto puede tardar varios minutos)..."
npm install --legacy-peer-deps

echo ""
echo "4. Iniciando servidor en puerto 3000..."
echo ""
echo "===========================================" 
echo "   El servidor estará disponible en:      "
echo "   http://localhost:3000                  "
echo "==========================================="
echo ""

npm start