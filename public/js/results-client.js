const copyButton = document.getElementById("copy-results");

copyButton.addEventListener("click", async () => {
    console.log("COPY HANDLER FIRED");

    copyButton.disabled = true;
    copyButton.textContent = "Copying...";

    try {
        const resultsData =
            document.getElementById("results-data");

        console.log(
            "results-data element:",
            resultsData
        );

        console.log(
            "results-data text:",
            JSON.stringify(resultsData?.textContent)
        );

        const songs =
            JSON.parse(resultsData.textContent);

        console.log("Songs:", songs);

        if (
            !Array.isArray(songs) ||
            songs.length === 0
        ) {
            throw new Error(
                "No songs were provided."
            );
        }

        const canvas =
            document.createElement("canvas");

        const ctx =
            canvas.getContext("2d");

        /*
         * ==========================================
         * CANVAS SETTINGS
         * ==========================================
         */

        const width = 1400;
        const padding = 60;

        /*
         * Top 3 artwork
         */
        const imageSize = 260;

        /*
         * Horizontal spacing
         */
        const podiumGap = 70;

        /*
         * Vertical positions
         *
         * 1st is higher.
         * 2nd and 3rd are lower.
         */
        const firstY = 200;
        const secondY = 235;
        const thirdY = 285;

        /*
         * Podium blocks
         */
        const firstBlockHeight = 100;
        const secondBlockHeight = 90;
        const thirdBlockHeight = 45;

        /*
         * Remaining results
         */
        const columnGap = 30;
        const columnWidth = 410;
        const rowHeight = 45;

        /*
         * ==========================================
         * TOP 3
         * ==========================================
         */

        const topSongs =
            songs.slice(0, 3);

        const remainingSongs =
            songs.slice(3);

        /*
         * ==========================================
         * COLUMN CALCULATIONS
         * ==========================================
         */

        const maxItemsPerColumn = 20;

        const columnCount =
            Math.ceil(
                remainingSongs.length /
                maxItemsPerColumn
            );

        const resultsWidth =
            columnCount > 0
                ? (
                    columnWidth *
                    columnCount
                ) +
                (
                    columnGap *
                    (columnCount - 1)
                )
                : 0;

        /*
         * ==========================================
         * PODIUM WIDTH
         * ==========================================
         */

        const podiumWidth =
            (
                imageSize * 3
            ) +
            (
                podiumGap * 2
            );

        /*
         * Make canvas wide enough for podium
         * and result columns.
         */
        const canvasWidth =
            Math.max(
                width,
                resultsWidth + padding * 2,
                podiumWidth + padding * 2
            );

        /*
         * ==========================================
         * HEIGHT CALCULATION
         * ==========================================
         */

        const podiumBottom =
            secondY +
            imageSize +
            secondBlockHeight +
            80;

        const topResultsHeight =
            topSongs.length > 0
                ? podiumBottom - 150
                : 0;

        const headerHeight = 150;

        const otherResultsHeaderHeight =
            remainingSongs.length > 0
                ? 100
                : 0;

        const rowsPerColumn =
            remainingSongs.length > 0
                ? Math.min(
                    remainingSongs.length,
                    maxItemsPerColumn
                )
                : 0;

        const columnsHeight =
            rowsPerColumn * rowHeight;

        const height =
            headerHeight +
            topResultsHeight +
            otherResultsHeaderHeight +
            columnsHeight +
            padding;

        canvas.width =
            canvasWidth;

        canvas.height =
            height;

        /*
         * ==========================================
         * BACKGROUND
         * ==========================================
         */

        ctx.fillStyle =
            "#000000";

        ctx.fillRect(
            0,
            0,
            canvasWidth,
            height
        );

        /*
         * ==========================================
         * LOAD TOP 3 IMAGES
         * ==========================================
         */

        const loadedImages =
            await Promise.all(
                topSongs.map(song =>
                    loadImage(song.image)
                )
            );

        /*
         * ==========================================
         * TOP 3 PODIUM
         * ==========================================
         */

        if (topSongs.length > 0) {

            /*
             * --------------------------------------
             * Calculate explicit X positions
             * --------------------------------------
             */

            const firstX =
                (
                    canvasWidth -
                    imageSize
                ) / 2;

            const secondX =
                firstX -
                imageSize -
                podiumGap;

            const thirdX =
                firstX +
                imageSize +
                podiumGap;

            /*
             * --------------------------------------
             * Positions
             * --------------------------------------
             */

            const positions = [
                {
                    x: firstX,
                    y: firstY,
                    rank: 1,
                    blockHeight:
                        firstBlockHeight
                },

                {
                    x: secondX,
                    y: secondY,
                    rank: 2,
                    blockHeight:
                        secondBlockHeight
                },

                {
                    x: thirdX,
                    y: thirdY,
                    rank: 3,
                    blockHeight:
                        thirdBlockHeight
                }
            ];

            /*
             * --------------------------------------
             * Podium colours
             * --------------------------------------
             */

            const podiumColors = {
                1: [
                    "#d4af37",
                    "#fff1a8"
                ],

                2: [
                    "#777777",
                    "#d8d8d8"
                ],

                3: [
                    "#8c5a35",
                    "#d99a6c"
                ]
            };

            /*
             * --------------------------------------
             * Draw podium platforms FIRST
             * --------------------------------------
             *
             * This ensures the platforms are always
             * visible behind the artwork.
             */

            positions.forEach(position => {

                /*
                 * Only draw positions that actually
                 * have a song.
                 */
                if (
                    !topSongs[
                    position.rank - 1
                    ]
                ) {
                    return;
                }

                const {
                    x,
                    y,
                    rank,
                    blockHeight
                } = position;

                const podiumY =
                    y +
                    imageSize +
                    15;

                const [
                    color1,
                    color2
                ] =
                    podiumColors[rank];

                /*
                 * Gradient
                 */
                const gradient =
                    ctx.createLinearGradient(
                        x,
                        podiumY,
                        x + imageSize,
                        podiumY
                    );

                gradient.addColorStop(
                    0,
                    color1
                );

                gradient.addColorStop(
                    1,
                    color2
                );

                /*
                 * Platform
                 */
                ctx.fillStyle =
                    gradient;

                ctx.fillRect(
                    x,
                    podiumY,
                    imageSize,
                    blockHeight
                );

                /*
                 * Platform outline
                 */
                ctx.strokeStyle =
                    "#ffffff";

                ctx.lineWidth = 2;

                ctx.strokeRect(
                    x,
                    podiumY,
                    imageSize,
                    blockHeight
                );
            });

            /*
             * --------------------------------------
             * Draw artwork
             * --------------------------------------
             */

            topSongs.forEach(
                (song, index) => {

                    const position =
                        positions[index];

                    if (!position) {
                        return;
                    }

                    const {
                        x,
                        y
                    } = position;

                    /*
                     * Artwork
                     */
                    ctx.drawImage(
                        loadedImages[index],
                        x,
                        y,
                        imageSize,
                        imageSize
                    );

                    /*
                     * Artwork border
                     */
                    ctx.strokeStyle =
                        "#ffffff";

                    ctx.lineWidth = 3;

                    ctx.strokeRect(
                        x,
                        y,
                        imageSize,
                        imageSize
                    );
                }
            );

            /*
             * --------------------------------------
             * Rank numbers and song names
             * --------------------------------------
             */

            topSongs.forEach(
                (song, index) => {

                    const position =
                        positions[index];

                    if (!position) {
                        return;
                    }

                    const {
                        x,
                        y,
                        rank,
                        blockHeight
                    } = position;

                    const podiumY =
                        y +
                        imageSize +
                        15;

                    /*
                     * Song title
                     */
                    const songFontSize =
                        getFittingFontSize(
                            ctx,
                            song.name,
                            imageSize - 20,
                            30,
                            10
                        );

                    ctx.font =
                        `bold ${songFontSize}px sans-serif`;

                    ctx.fillStyle =
                        "#000000";

                    ctx.textAlign =
                        "center";

                    ctx.fillText(
                        song.name,
                        x + imageSize / 2,
                        podiumY + 5 + blockHeight/2
                    );
                }
            );
        }

        /*
         * ==========================================
         * REMAINING RESULTS
         * ==========================================
         */

        if (remainingSongs.length > 0) {

            /*
             * Start below the complete podium.
             */
            const tableStartY =
                podiumBottom +
                45;

            /*
             * Section title
             */
            ctx.fillStyle =
                "#ffffff";

            ctx.font =
                "bold 28px sans-serif";

            ctx.textAlign =
                "left";

            ctx.fillText(
                "OTHER RESULTS",
                padding,
                tableStartY
            );

            /*
             * --------------------------------------
             * Columns
             * --------------------------------------
             */

            for (
                let columnIndex = 0;
                columnIndex < columnCount;
                columnIndex++
            ) {

                const columnSongs =
                    remainingSongs.slice(
                        columnIndex *
                        maxItemsPerColumn,

                        (
                            columnIndex + 1
                        ) *
                        maxItemsPerColumn
                    );

                /*
                 * X position
                 */
                const columnX =
                    padding +
                    columnIndex *
                    (
                        columnWidth +
                        columnGap
                    );

                /*
                 * Header
                 */
                const headerY =
                    tableStartY +
                    40;

                ctx.fillStyle =
                    "#ffffff";

                ctx.font =
                    "bold 17px sans-serif";

                ctx.textAlign =
                    "left";

                ctx.fillText(
                    "Rank",
                    columnX,
                    headerY
                );

                ctx.fillText(
                    "Song",
                    columnX + 70,
                    headerY
                );

                /*
                 * ----------------------------------
                 * Songs
                 * ----------------------------------
                 */

                columnSongs.forEach(
                    (song, rowIndex) => {

                        /*
                         * Global rank
                         */
                        const globalIndex =
                            columnIndex *
                            maxItemsPerColumn +
                            rowIndex;

                        /*
                         * Row Y
                         */
                        const y =
                            headerY +
                            35 +
                            rowIndex *
                            rowHeight;

                        /*
                         * --------------------------------
                         * Rank
                         * --------------------------------
                         */

                        ctx.fillStyle =
                            "#ffffff";

                        ctx.font =
                            "bold 18px sans-serif";

                        ctx.textAlign =
                            "left";

                        ctx.fillText(
                            `${globalIndex + 4}`,
                            columnX,
                            y
                        );

                        /*
                         * --------------------------------
                         * Song cell
                         * --------------------------------
                         */

                        const songCellX =
                            columnX + 60;

                        const songCellWidth =
                            columnWidth - 60;

                        const songCellHeight =
                            32;

                        /*
                         * Album colours
                         */

                        const [
                            color1,
                            color2
                        ] =
                            getAlbumColors(
                                song.album
                            );

                        const gradient =
                            ctx.createLinearGradient(
                                songCellX,
                                0,
                                songCellX +
                                songCellWidth,
                                0
                            );

                        gradient.addColorStop(
                            0,
                            color1
                        );

                        gradient.addColorStop(
                            1,
                            color2
                        );

                        /*
                         * Background
                         */

                        ctx.fillStyle =
                            gradient;

                        ctx.fillRect(
                            songCellX,
                            y - 22,
                            songCellWidth,
                            songCellHeight
                        );

                        /*
                         * --------------------------------
                         * Song name
                         * --------------------------------
                         */

                        const songX =
                            songCellX + 10;

                        const songMaxWidth =
                            songCellWidth - 20;

                        const songFontSize =
                            getFittingFontSize(
                                ctx,
                                song.name,
                                songMaxWidth,
                                18,
                                12
                            );

                        ctx.fillStyle =
                            "#ffffff";

                        ctx.font =
                            `${songFontSize}px sans-serif`;

                        ctx.textAlign =
                            "left";

                        ctx.fillText(
                            song.name,
                            songX,
                            y
                        );
                    }
                );
            }
        }

        /*
         * ==========================================
         * CONVERT CANVAS TO PNG
         * ==========================================
         */

        const blob =
            await new Promise(
                (resolve, reject) => {

                    canvas.toBlob(
                        blob => {

                            if (blob) {
                                resolve(blob);
                            } else {
                                reject(
                                    new Error(
                                        "Failed to create PNG."
                                    )
                                );
                            }
                        },
                        "image/png"
                    );
                }
            );

        /*
         * ==========================================
         * CLIPBOARD SUPPORT
         * ==========================================
         */

        if (
            !navigator.clipboard ||
            !window.ClipboardItem
        ) {
            throw new Error(
                "This browser does not support copying images to the clipboard."
            );
        }

        /*
         * ==========================================
         * COPY PNG
         * ==========================================
         */

        await navigator.clipboard.write([
            new ClipboardItem({
                "image/png": blob
            })
        ]);

        /*
         * ==========================================
         * SUCCESS
         * ==========================================
         */

        copyButton.textContent =
            "Copied Image!";

        setTimeout(() => {

            copyButton.textContent =
                "Copy Results";

        }, 2000);

    } catch (error) {

        console.error(
            "Failed to copy results:",
            error
        );

        copyButton.textContent =
            "Copy Failed";

        setTimeout(() => {

            copyButton.textContent =
                "Copy Results";

        }, 2500);

    } finally {

        copyButton.disabled =
            false;
    }
});


/*
 * ==============================================
 * LOAD IMAGE
 * ==============================================
 */

function loadImage(src) {

    return new Promise(
        (resolve, reject) => {

            const image =
                new Image();

            image.onload = () => {
                resolve(image);
            };

            image.onerror = () => {

                reject(
                    new Error(
                        `Failed to load image: ${src}`
                    )
                );
            };

            image.src = src;
        }
    );
}


/*
 * ==============================================
 * DRAW WRAPPED TEXT
 * ==============================================
 */

function drawWrappedText(
    ctx,
    text,
    centerX,
    startY,
    maxWidth,
    lineHeight
) {

    const words =
        String(text).split(" ");

    let line = "";
    let y = startY;

    ctx.textAlign =
        "center";

    for (const word of words) {

        const testLine =
            line.length === 0
                ? word
                : `${line} ${word}`;

        const textWidth =
            ctx.measureText(
                testLine
            ).width;

        if (
            textWidth > maxWidth &&
            line.length > 0
        ) {

            ctx.fillText(
                line,
                centerX,
                y
            );

            line = word;
            y += lineHeight;

        } else {

            line = testLine;
        }
    }

    if (line.length > 0) {

        ctx.fillText(
            line,
            centerX,
            y
        );
    }
}


/*
 * ==============================================
 * FIT TEXT TO WIDTH
 * ==============================================
 */

function getFittingFontSize(
    ctx,
    text,
    maxWidth,
    startingSize = 18,
    minimumSize = 12
) {

    let fontSize =
        startingSize;

    while (
        fontSize > minimumSize
    ) {

        ctx.font =
            `${fontSize}px sans-serif`;

        if (
            ctx.measureText(
                String(text)
            ).width <= maxWidth
        ) {
            break;
        }

        fontSize--;
    }

    return fontSize;
}


/*
 * ==============================================
 * ALBUM COLOURS
 * ==============================================
 */

const albumColors = {

    "BABYMETAL": [
        "#000000",
        "#570303"
    ],

    "METAL RESISTANCE": [
        "#000000",
        "#aea463"
    ],

    "METAL GALAXY": [
        "#6e6464",
        "#234c55"
    ],

    "THE OTHER ONE": [
        "#010101",
        "#615f5d"
    ],

    "METAL FORTH": [
        "#000000",
        "#FFFFFF"
    ],

    "Collabs": [
        "#e63946",
        "#2a9d8f"
    ],

    "Covers": [
        "#ff6b6b",
        "#51cf66"
    ]
};


/*
 * ==============================================
 * GET ALBUM COLOURS
 * ==============================================
 */

function getAlbumColors(album) {

    const albumName =
        String(
            album ||
            "Unknown Album"
        );

    if (
        albumColors[albumName]
    ) {

        return albumColors[
            albumName
        ];
    }

    /*
     * Fallback
     */
    return [
        "#333333",
        "#666666"
    ];
}