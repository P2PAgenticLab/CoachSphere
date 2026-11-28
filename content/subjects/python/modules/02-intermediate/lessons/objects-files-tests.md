# Objects, files, tests, and packaging

A class is a bundle of data and the operations that keep that data honest. A Quiz with a list of scores and a method that counts the passing ones is a class. A class with forty methods that do unrelated jobs is a module that is pretending. If the data does not need an invariant, a function and a dict are enough. Reaching for a class because the tutorial did is the same mistake as reaching for a list.

Files go through pathlib. A Path knows how to join pieces without you concatenating slashes. Open a file with a with statement so it closes when the block ends, including when an exception fires. Text mode is for text. Binary mode is for bytes. Encoding is utf-8 unless you have a reason written down.

pytest finds functions named test_. A test calls the function and asserts the result. A test that only checks that no exception was raised is a weak test. Give it an input and an expected count. A fixture builds the input once when several tests share it. Do not put the expected answer in a print.

Packaging is how someone else runs your code. A pyproject.toml names the project, the Python version, and the dependencies. A virtual environment keeps those dependencies off the system interpreter. pip install -e . installs your package in editable mode so tests import it the way a user will. A script that only runs if you cd into the folder and set PYTHONPATH is not packaged.

The intermediate bar is small and strict. One module, one class or a few functions, a test file, a pyproject. If those four exist, the advanced topics have something to stand on.
