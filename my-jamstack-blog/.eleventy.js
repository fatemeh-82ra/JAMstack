// .eleventy.js
module.exports = function(eleventyConfig) {
    // Pass through the css folder to the output
    eleventyConfig.addPassthroughCopy("css");

    // Configure the input and output directories
    return {
        dir: {
            input: ".",
            includes: "_includes",
            output: "_site",
        },
    };
};