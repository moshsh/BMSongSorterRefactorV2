const copyButton = document.getElementById("copy-results");

copyButton.addEventListener("click", async () => {
    copyButton.disabled = true;
    copyButton.textContent = "Copying...";

    try {
        const resultsData = document.getElementById("results-data");

        const songs = JSON.parse(resultsData.textContent);

        console.log("Songs:", songs);

        if (!Array.isArray(songs) || songs.length === 0) {
            throw new Error("No songs were provided.");
        }

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        const width = 1000;
        const padding = 60;
        const topCardSize = 250;
        const gap = 30;
        const tableRowHeight = 45;

        const topSongs = songs.slice(0, 3);
        const remainingSongs = songs.slice(3);

        /*
         * Calculate canvas height
         */
        const headerHeight = 150;
        const topResultsHeight = topCardSize + 100;
        const tableHeaderHeight = remainingSongs.length > 0 ? 80 : 0;
        const tableHeight =
            remainingSongs.length * tableRowHeight;

        const height =
            headerHeight +
            topResultsHeight +
            tableHeaderHeight +
            tableHeight +
            padding;

        canvas.width = width;
        canvas.height = height;

        /*
         * Background
         */
        ctx.fillStyle = "#000000";
        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        /*
         * Header
         */
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";

        ctx.font = "bold 42px sans-serif";
        ctx.fillText(
            "RESULTS",
            width / 2,
            60
        );

        ctx.font = "20px sans-serif";
        ctx.fillText(
            "天下メタル結果",
            width / 2,
            100
        );

        /*
         * Load top 3 images
         */
        const loadedImages = await Promise.all(
            topSongs.map(song => loadImage(song.image))
        );

        /*
         * Top 3 results
         */
        const totalCardsWidth =
            (topCardSize * topSongs.length) +
            (gap * (topSongs.length - 1));

        const startX =
            (width - totalCardsWidth) / 2;

        const imageY = 155;

        topSongs.forEach((song, index) => {
            const x =
                startX +
                index * (topCardSize + gap);

            /*
             * Rank
             */
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 28px sans-serif";
            ctx.textAlign = "center";

            ctx.fillText(
                `#${index + 1}`,
                x + topCardSize / 2,
                imageY - 15
            );

            /*
             * Image
             */
            ctx.drawImage(
                loadedImages[index],
                x,
                imageY,
                topCardSize,
                topCardSize
            );

            /*
             * Song name
             */
            ctx.font = "bold 20px sans-serif";

            drawWrappedText(
                ctx,
                song.name,
                x + topCardSize / 2,
                imageY + topCardSize + 35,
                topCardSize,
                25
            );
        });

        /*
         * Remaining results
         */
        if (remainingSongs.length > 0) {
            const tableStartY =
                imageY +
                topCardSize +
                100;

            ctx.textAlign = "left";

            ctx.font = "bold 22px sans-serif";
            ctx.fillStyle = "#ffffff";

            ctx.fillText(
                "Other Results",
                padding,
                tableStartY
            );

            /*
             * Table header
             */
            const headerY = tableStartY + 40;

            ctx.font = "bold 17px sans-serif";

            ctx.fillText(
                "Rank",
                padding,
                headerY
            );

            ctx.fillText(
                "Song",
                padding + 70,
                headerY
            );

            /*
             * Table rows
             */
            remainingSongs.forEach((song, index) => {
                const y =
                    headerY +
                    35 +
                    index * tableRowHeight;

                /*
                 * Separator
                 */
                ctx.fillStyle = "#333333";

                ctx.fillRect(
                    padding,
                    y - 25,
                    width - padding * 2,
                    1
                );

                /*
                 * Rank
                 */
                ctx.fillStyle = "#ffffff";
                ctx.font = "bold 18px sans-serif";

                ctx.fillText(
                    `${index + 4}`,
                    padding,
                    y
                );

                /*
                 * Song name
                 */
                ctx.font = "18px sans-serif";

                ctx.fillText(
                    song.name,
                    padding + 70,
                    y
                );
            });
        }

        /*
         * Convert canvas to PNG
         */
        const blob = await new Promise((resolve, reject) => {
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
        });

        /*
         * Check clipboard support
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
         * Copy PNG to clipboard
         */
        await navigator.clipboard.write([
            new ClipboardItem({
                "image/png": blob
            })
        ]);

        /*
         * Success
         */
        copyButton.textContent = "Copied!";

        setTimeout(() => {
            copyButton.textContent = "Copy Results";
        }, 2000);

    } catch (error) {
        console.error(
            "Failed to copy results:",
            error
        );

        copyButton.textContent = "Copy Failed";

        setTimeout(() => {
            copyButton.textContent = "Copy Results";
        }, 2500);

    } finally {
        copyButton.disabled = false;
    }
});


/*
 * Load an image and return a Promise
 */
function loadImage(src) {
    return new Promise((resolve, reject) => {
        const image = new Image();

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
    });
}


/*
 * Draw text centered and wrapped
 */
function drawWrappedText(
    ctx,
    text,
    centerX,
    startY,
    maxWidth,
    lineHeight
) {
    const words = String(text).split(" ");

    let line = "";
    let y = startY;

    ctx.textAlign = "center";

    for (const word of words) {
        const testLine =
            line.length === 0
                ? word
                : `${line} ${word}`;

        const textWidth =
            ctx.measureText(testLine).width;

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