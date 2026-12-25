# No Flatpak or Snap at first

d7code ships as AppImage, deb, rpm and an Arch user repository package. Flatpak and Snap isolate an app from the rest of the system, but d7code's whole job is to run the user's own agents, shells, compilers and git setup. Working around the isolation would remove its benefit and add a class of bugs.
