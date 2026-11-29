# Friday checkpoint: the rollout

The Friday rollout checkpoint is three facts. The image digest that is serving, the percent of traffic on the new revision, and the previous revision you can send traffic back to. If you cannot say the digest, you do not know what you shipped.

A tag that moves is not the digest. Read the digest from the revision, not from the label someone hopes is current. The checkpoint fails if the only identity is a tag.

The first percent is small on purpose. One hundred percent before you have looked at errors is not a checkpoint. It is a bet. Write the percent you actually moved.

The rollback revision is still there. If you deleted it to tidy the list, the checkpoint is failed even if the new revision looks healthy. Tidying waits until after a peak.

Stop when the three facts are written. Do not spend the checkpoint designing the next feature. Write the check down before you add a second route, a second revision, or a second sentence of explanation. The first check is the one a reviewer can rerun tomorrow morning without asking you what you meant.

### Try this

Write the digest, the percent, and the revision you would return to.
