module.exports = function (grunt) {
    const sass = require('node-sass');

    grunt.initConfig({
        // Tailwind CSS Compilation
        exec: {
            tailwind: {
                cmd: "npx tailwindcss -i ./src/assets/scss/tailwind.scss -o ./src/assets/css/tailwind.css --watch"
            }
        },

        // SASS Compilation
        sass: {
            dist: {
                options: {
                    outputStyle: 'compressed',
                    implementation: sass,
                },
                files: [{
                    'src/assets/css/style.min.css': ['src/assets/scss/styles.scss'],
                    'src/assets/fonts/font-awesome.css': 'node_modules/font-awesome/css/font-awesome.scss',
                    'src/assets/css/prism.min.css': 'node_modules/prismjs/themes/prism-coy.min.css',
                }]
            }
        },

        // JavaScript Minification
        uglify: {
            my_target: {
                files: {
                    'src/assets/bundles/libscripts.bundle.js': [
                        'node_modules/jquery/dist/jquery.min.js',
                        'node_modules/apexcharts/dist/apexcharts.min.js',
                        'node_modules/flowbite/dist/flowbite.min.js',
                    ],
                    'src/assets/bundles/alpine.js': ['node_modules/alpinejs/dist/cdn.min.js'],
                    'src/assets/bundles/prism.bundle.js': ['node_modules/prismjs/prism.js'],
                    'src/assets/bundles/inputmask.bundle.js': ['node_modules/inputmask/dist/inputmask.min.js'],
                    'src/assets/bundles/fullcalendar.bundle.js': ['node_modules/fullcalendar/index.global.min.js'],
                }
            }
        },

        // Watch for changes
        watch: {
            css: {
                files: ["src/assets/scss/**/*.scss"],
                tasks: ["sass"],
                options: { spawn: false },
            },
            js: {
                files: ["src/js/**/*.js"],
                tasks: ["uglify"],
                options: { spawn: false },
            },
        }
    });

    // Load NPM Tasks
    grunt.loadNpmTasks("grunt-exec");
    grunt.loadNpmTasks("grunt-sass");
    grunt.loadNpmTasks("grunt-contrib-uglify");
    grunt.loadNpmTasks("grunt-contrib-watch");

    // Register Commands
    grunt.registerTask("buildcss", ["sass"]);
    grunt.registerTask("buildjs", ["uglify"]);
    grunt.registerTask("watchall", ["watch"]);
    grunt.registerTask("buildtailwind", ["exec:tailwind"]);

    // Single Command to Run Everything
    grunt.registerTask("default", ["exec:tailwind", "sass", "uglify", "watch"]);
};
