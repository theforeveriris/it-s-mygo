import {App, Plugin} from 'obsidian';

export default class MyGoPlugin extends Plugin {

	onload() {
		// Register markdown code block processor for 'mygo' language
		this.registerMarkdownCodeBlockProcessor('mygo', (source, el, ctx) => {
			// Create a container for the go board
			const boardContainer = el.createEl('div', {
				cls: 'mygo-board-container'
			});

			// Parse parameters and go game record
			const {params, moves} = this.parseGoGameRecord(source);

			// Apply parameters
			const site = params.site || 'left';
			const style = params.style || 'classic';
			const frame = params.frame || 'yes';
			const note = params.note;
			const size = params.size || 100; // Default to 100%

			// Set container alignment
			boardContainer.style.display = 'flex';
			boardContainer.style.flexDirection = 'column';
			boardContainer.style.alignItems = site === 'left' ? 'flex-start' : site === 'right' ? 'flex-end' : 'center';

			// Render the go board
			this.renderGoBoard(boardContainer, moves, style, frame, note, size);
		});
	}

	onunload() {
	}

	// Parse standard go game record format with parameters
	parseGoGameRecord(source: string): {params: {site?: string, style?: string, frame?: string, note?: string, size?: number}, moves: Array<{x: number, y: number, color: 'black' | 'white'}>} {
		const params: {site?: string, style?: string, frame?: string, note?: string, size?: number} = {};
		const moves: Array<{x: number, y: number, color: 'black' | 'white'}> = [];
		const lines = source.trim().split('\n');

		let currentColor: 'black' | 'white' = 'black';

		for (const line of lines) {
			const trimmedLine = line.trim();
			if (trimmedLine === '' || trimmedLine.startsWith('#')) {
				continue; // Skip empty lines and comments
			}

			// Check for parameters
			const paramMatch = trimmedLine.match(/^\s*([a-z]+):(.+)\s*$/i);
			if (paramMatch && paramMatch[1] && paramMatch[2]) {
				const [, key, value] = paramMatch;
				const lowerKey = key.toLowerCase();
				const lowerValue = value.toLowerCase();

				// Validate and store parameters
				if (lowerKey === 'site' && ['left', 'right', 'center'].includes(lowerValue)) {
					params.site = lowerValue;
				} else if (lowerKey === 'style' && ['classic', 'simple', 'modern', 'japanese', 'vintage', 'minimal'].includes(lowerValue)) {
					params.style = lowerValue;
				} else if (lowerKey === 'frame' && ['yes', 'no'].includes(lowerValue)) {
					params.frame = lowerValue;
				} else if (lowerKey === 'note') {
					params.note = value;
				} else if (lowerKey === 'size') {
					const sizeValue = parseInt(value, 10);
					if (sizeValue >= 40 && sizeValue <= 100) {
						params.size = sizeValue;
					}
				}
				continue;
			}

			// Extract coordinate from line (e.g., "K16", "Q4", "D4")
			const coordMatch = trimmedLine.match(/^\s*([A-S])(1[0-9]|[1-9])/i);
			if (coordMatch) {
				const [, col, row] = coordMatch;
				if (col && row) {
					// Calculate x coordinate (A=0, B=1, ..., S=18) - left to right
					let x = col.toUpperCase().charCodeAt(0) - 'A'.charCodeAt(0);

					// Calculate y coordinate (1=18 at bottom, 19=0 at top) - bottom to top
					const y = 19 - parseInt(row, 10);

					if (x >= 0 && x < 19 && y >= 0 && y < 19) {
						moves.push({x, y, color: currentColor});
						currentColor = currentColor === 'black' ? 'white' : 'black';
					}
				}
			}
		}

		return {params, moves};
	}

	// Render the go board with moves
	renderGoBoard(container: HTMLElement, moves: Array<{x: number, y: number, color: 'black' | 'white'}>, style: string, frame: string = 'yes', note?: string, size: number = 100) {
		// Create board element with coordinates container
		const boardWrapper = container.createEl('div', {
			cls: `mygo-board-wrapper mygo-style-${style} ${frame === 'no' ? 'mygo-hide-coords' : ''}`
		});
		
		// Apply scaling
		const scaleFactor = size / 100;
		boardWrapper.style.transform = `scale(${scaleFactor})`;
		boardWrapper.style.transformOrigin = '0 0';
		boardWrapper.style.width = `${440 * scaleFactor}px`;
		boardWrapper.style.height = `${440 * scaleFactor}px`;

		// Create board element
		const board = boardWrapper.createEl('div', {
			cls: 'mygo-board'
		});

		// Add coordinates
		if (frame !== 'no') {
			this.addCoordinates(boardWrapper);
		}

		// Create grid lines (19x19 lines for 18x18 grid)
		const gridSize = 18; // 18x18 grid
		const lineCount = gridSize + 1; // 19 lines
		const cellSize = 400 / gridSize; // 400px board divided by 18 cells
		for (let i = 0; i < lineCount; i++) {
			// Horizontal lines
			const horizontalLine = board.createEl('div', {
				cls: 'mygo-grid-line mygo-horizontal'
			});
			horizontalLine.style.top = `${i * cellSize}px`;

			// Vertical lines
			const verticalLine = board.createEl('div', {
				cls: 'mygo-grid-line mygo-vertical'
			});
			verticalLine.style.left = `${i * cellSize}px`;
		}

		// Add star points
		this.addStarPoints(board, cellSize);

		// Place stones (on grid intersections)
		for (const [index, move] of moves.entries()) {
			const stone = board.createEl('div', {
				cls: `mygo-stone mygo-${move.color}`
			});
			// Calculate position to place stone on grid intersection
			stone.style.left = `${move.x * cellSize}px`; // Place on vertical line
			stone.style.top = `${move.y * cellSize}px`; // Place on horizontal line
			// Add move number
			stone.textContent = (index + 1).toString();
		}

		// Add note if provided
		if (note) {
			const noteElement = container.createEl('div', {
				cls: 'mygo-note'
			});
			noteElement.textContent = note;
		}
	}

	// Add star points to the board
	addStarPoints(board: HTMLElement, cellSize: number) {
		// Star point positions for 18x18 grid (3,3), (3,9), (3,15), (9,3), (9,9), (9,15), (15,3), (15,9), (15,15)
		const starPoints = [
			{ x: 3, y: 3 }, { x: 3, y: 9 }, { x: 3, y: 15 },
			{ x: 9, y: 3 }, { x: 9, y: 9 }, { x: 9, y: 15 },
			{ x: 15, y: 3 }, { x: 15, y: 9 }, { x: 15, y: 15 }
		];

		for (const point of starPoints) {
			const starPoint = board.createEl('div', {
				cls: 'mygo-star-point'
			});
			starPoint.style.left = `${point.x * cellSize}px`;
			starPoint.style.top = `${point.y * cellSize}px`;
		}
	}

	// Add standard go coordinates
	addCoordinates(wrapper: HTMLElement) {
		// Create coordinate labels
		const coordLabels = wrapper.createEl('div', {
			cls: 'mygo-coordinates'
		});

		const gridSize = 18; // 18x18 grid
		const lineCount = gridSize + 1; // 19 lines
		const cellSize = 400 / gridSize; // 400px board divided by 18 cells

		// Add horizontal coordinates (A-S) - only top
		const letters = 'ABCDEFGHIJKLMNOPQRST'; // This has 19 letters, from A to T
		for (let i = 0; i < lineCount; i++) {
			// Top coordinates
			const topCoord = coordLabels.createEl('div', {
				cls: 'mygo-coord mygo-coord-top',
				text: letters[i]
			});
			topCoord.style.left = `${20 + (i * cellSize) - 8}px`;
		}

		// Add vertical coordinates (1-19) - only left
		for (let i = 0; i < lineCount; i++) {
			// Left coordinates
			const leftCoord = coordLabels.createEl('div', {
				cls: 'mygo-coord mygo-coord-left',
				text: (lineCount - i).toString()
			});
			leftCoord.style.top = `${20 + (i * cellSize) - 8}px`;
			leftCoord.style.left = `-16px`;
		}
	}

}
