# Packaging and tests

A package is how someone else runs your code without standing in your folder. pyproject.toml names the project, the Python version, and the dependencies. A virtual environment keeps those dependencies off the system interpreter. An editable install lets tests import the package the way a user will.

pytest discovers functions whose names start with test_. A useful test calls the function and asserts a result. A test that only checks that nothing raised is weak. Give it an input and an expected count. A fixture builds a shared input once. Do not hide the expected answer in a print.

The module, the test file, and the project file are the three paths. If the code only runs after you set a private import path by hand, it is not packaged. The next person will not know that trick, and the failure will look like a missing module.

Keep the intermediate bar small. One module, tests that assert a result, and a project file. If those exist, later work has something to install.
