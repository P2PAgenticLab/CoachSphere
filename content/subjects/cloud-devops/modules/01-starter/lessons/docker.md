# Docker for a service

An image is the built artifact. A container is a running copy of that image. Rebuilding from a changed Dockerfile produces a new image. Restarting a container does not rebuild it. If a fix is only inside a running container, the next start loses it.

A Dockerfile is a list of layers. Copy the dependency file and install it before you copy the rest of the source. Then a source-only change does not download the world again. A multi-stage build compiles in one stage and copies the result into a smaller runtime stage. The compiler and the test tools do not belong in the image you ship.

Do not run the process as root. Create a user in the image and switch to it. A root process that is compromised has more room to move. Publish a port when a caller outside the container must reach it. EXPOSE is a note. It does not open the port by itself.

Keep secrets out of the image. A password in a RUN echo, an ENV, or a copied .env file is in a layer someone can read. Pass the secret at run time from a secret store. Add .dockerignore so keys, .git, and local data never enter the build context.

Tag the image with something you can point at later, not only latest. latest moves. A deploy that says latest does not tell you which build is running. Put a health check on the process that actually serves traffic, and fail the build when the tests fail. The image is not done because docker build exited zero.

### Try this

Name one file that must stay out of the image, and the tag you would deploy instead of latest.
