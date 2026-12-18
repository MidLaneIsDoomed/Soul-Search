class PipePuzzle {
    constructor(containerId, options = {}) {
      this.container = document.getElementById(containerId);
      this.onSolve = options.onSolve || (() => console.log('Pussel löst!'));
      
      this.cols = 4;
      this.rows = 4;
      
      // N, E, S, W (Upp, Höger, Ner, Vänster)
      this.types = {
        I: [true, false, true, false],     // Rakt rör
        L: [true, true, false, false],    // Sväng
        T: [true, true, true, false],     // T-korsning
        CROSS: [true, true, true, true]   // KrysSKorsning
      };
  
      // 4x4 Ban-layout (Form + Rätt rotation 0..3)
      this.layout = [
        { type: 'L', correctRot: 1 }, { type: 'I', correctRot: 1 }, { type: 'L', correctRot: 2 }, { type: 'I', correctRot: 1 },
        { type: 'I', correctRot: 0 }, { type: 'T', correctRot: 1 }, { type: 'T', correctRot: 2 }, { type: 'L', correctRot: 2 },
        { type: 'L', correctRot: 0 }, { type: 'T', correctRot: 3 }, { type: 'I', correctRot: 0 }, { type: 'I', correctRot: 0 },
        { type: 'I', correctRot: 1 }, { type: 'L', correctRot: 0 }, { type: 'L', correctRot: 1 }, { type: 'L', correctRot: 3 }
      ];
  
      this.startIdx = 0;
      this.endIdx = 15;
      this.grid = [];
      this.isSolved = false;
  
      this.init();
    }
  
    init() {
      this.container.innerHTML = '';
      this.grid = this.layout.map((item, idx) => {
        // Slumpa rotation vid start (0..3)
        const initialRot = Math.floor(Math.random() * 4);
        return {
          ...item,
          rotation: initialRot,
          isStart: idx === this.startIdx,
          isEnd: idx === this.endIdx,
          powered: false
        };
      });
  
      this.render();
      this.updatePowerState();
    }
  
    render() {
      this.grid.forEach((tile, idx) => {
        const tileEl = document.createElement('div');
        tileEl.className = `tile ${tile.isStart ? 'tile-start' : ''} ${tile.isEnd ? 'tile-end' : ''}`;
        
        const svg = this.createSVG(tile.type);
        svg.style.transform = `rotate(${tile.rotation * 90}deg)`;
        tileEl.appendChild(svg);
  
        tileEl.addEventListener('click', () => this.rotateTile(idx, svg));
        this.container.appendChild(tileEl);
        tile.element = tileEl;
        tile.svgElement = svg;
      });
    }
  
    createSVG(type) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 100 100');
  
      let paths = '';
      if (type === 'I') paths = 'M 50 0 L 50 100';
      if (type === 'L') paths = 'M 50 0 L 50 50 L 100 50';
      if (type === 'T') paths = 'M 50 0 L 50 100 M 50 50 L 100 50';
      if (type === 'CROSS') paths = 'M 50 0 L 50 100 M 0 50 L 100 50';
  
      svg.innerHTML = `
        <path class="pipe-bg" d="${paths}" />
        <path class="pipe-active" d="${paths}" />
      `;
      return svg;
    }
  
    rotateTile(idx, svgEl) {
      if (this.isSolved) return;
  
      const tile = this.grid[idx];
      tile.rotation = (tile.rotation + 1) % 4;
      svgEl.style.transform = `rotate(${tile.rotation * 90}deg)`;
  
      this.updatePowerState();
    }
  
    // Tar reda på vilka sidor röröppningarna pekar mot just nu
    getConnections(tile) {
      const base = this.types[tile.type];
      const shift = tile.rotation;
      return [
        base[(4 - shift) % 4],     // N
        base[(5 - shift) % 4],     // E
        base[(6 - shift) % 4],     // S
        base[(7 - shift) % 4]      // W
      ];
    }
  
    updatePowerState() {
      // Återställ ström
      this.grid.forEach(t => t.powered = false);
  
      // BFS för att sprida strömmen från starten
      const queue = [this.startIdx];
      const visited = new Set();
      this.grid[this.startIdx].powered = true;
  
      while (queue.length > 0) {
        const currentIdx = queue.shift();
        visited.add(currentIdx);
  
        const tile = this.grid[currentIdx];
        const connections = this.getConnections(tile);
        const r = Math.floor(currentIdx / this.cols);
        const c = currentIdx % this.cols;
  
        // Grannar: [N (-cols), E (+1), S (+cols), W (-1)]
        const neighbors = [
          { idx: currentIdx - this.cols, dir: 0, oppDir: 2, valid: r > 0 },
          { idx: currentIdx + 1,        dir: 1, oppDir: 3, valid: c < this.cols - 1 },
          { idx: currentIdx + this.cols, dir: 2, oppDir: 0, valid: r < this.rows - 1 },
          { idx: currentIdx - 1,        dir: 3, oppDir: 1, valid: c > 0 }
        ];
  
        neighbors.forEach(n => {
          if (n.valid && !visited.has(n.idx) && connections[n.dir]) {
            const neighborTile = this.grid[n.idx];
            const neighborConnections = this.getConnections(neighborTile);
  
            // Om motstående sida också öppnar sig finns det en koppling
            if (neighborConnections[n.oppDir]) {
              neighborTile.powered = true;
              queue.push(n.idx);
            }
          }
        });
      }
  
      // Uppdatera DOM-klasser för visuella strömflöden
      this.grid.forEach(t => {
        if (t.powered) {
          t.element.classList.add('powered');
        } else {
          t.element.classList.remove('powered');
        }
      });
  
      // Kontrollera om spelet är löst (strömmen når slutet)
      if (this.grid[this.endIdx].powered && !this.isSolved) {
        this.isSolved = true;
        setTimeout(() => this.onSolve(), 300);
      }
    }
  }
  
  // Starta pusslet och fånga upp vinsten i ert progressionssystem:


  const puzzle = new PipePuzzle('puzzleGrid', {
    onSolve: () => {
      document.querySelector(".pipe-puzzle-container").style.display = "none";
    }
  });