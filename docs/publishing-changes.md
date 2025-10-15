# Publishing local changes to GitHub

When you work on this project locally (for example with Cursor or another editor), your commits only live on your machine until you push them to a remote. Follow these steps to see them on GitHub:

1. **Check your status**
   ```bash
   git status
   ```
   Make sure every file you want to share is staged and committed.

2. **Commit if needed**
   ```bash
   git add <files>
   git commit -m "Describe your change"
   ```

3. **Push to the remote branch**
   ```bash
   git push origin <branch-name>
   ```
   Replace `<branch-name>` with the branch you are working on. After this command succeeds, the commits become visible on GitHub.

4. **Open or update the pull request**
   If the branch already has a pull request, refresh the page and you will see the new commits. Otherwise create a PR from the branch in the GitHub UI.

> Tip: Cursor can run these Git commands directly from its terminal so you do not need to leave the editor.
