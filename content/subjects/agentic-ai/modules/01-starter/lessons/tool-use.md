# Tool use

A tool is a function the model may call by name. The schema says the inputs. The implementation does one job. If the description is "help the user", you do not have a tool. You have a second prompt.

The model proposes the call. Your code decides whether to run it. A read of a lesson can be allowed. A write that changes a case, sends a message, or spends money needs a rule you can point at. Do not let the model be the only thing that knows the URL or the secret.

Test the tool without the model. Pass the inputs, assert the result, and assert the thing you will not do. A tool that only works when the model happens to phrase the call is not ready.

Log the name, the inputs you are willing to keep, and the result. Do not log the secret the tool used. If the call fails, return the failure. Do not invent a successful payload to keep the loop moving. A reviewer should be able to replay the call from the log without asking the model what it meant.

### Try this

Name one tool, its inputs, and the side effect you will not allow the model to trigger alone.
