# LLM basics

A model call returns text that fits the prompt. It does not look up your case, your table, or yesterday's decision unless you put that text in the prompt. If the answer sounds finished, that is not evidence. Check the shape before you trust it.

Ask for a structure you can validate. A plan with a title and weeks is checkable. A paragraph that says "it depends" is not. When the shape is wrong, retry or refuse. Do not pass a broken object to the next step and hope the screen hides it.

Temperature and a longer prompt do not add facts the model was not given. A missing column in the answer is a missing column. Do not fill it from a guess and call the row complete. Log the prompt and the failure so the next person can see why you rejected it.

Keep the secret out of the prompt. A key, a password, and a customer's private note do not belong in the text you send. The model is not a safe place to store them, and the log should not keep them either.

### Try this

Name one fact the model cannot know unless you supply it, and the shape you will check before you use the answer.
