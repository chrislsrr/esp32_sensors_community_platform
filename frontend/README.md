# Requirements

# CI/CD
This project will use a CI/CD pipeline to automatically deploy a dockerized version of this project on gitlab container registry.\
To do so, you must deploy a gitlab-runner on your local machine using **docker-compose.yaml** file.

```sh
# Start docker-compose
docker-compose up -d
# Stop docker-compose
docker-compose down
```
Once started, go to your project settings>CI/CD and follow "Runners" section.\
Do not forget to enable "Run untagged jobs" !\

In **config.toml** of the gitlab runner volume, you will need to set *privileged* option to true.



# Make a Release

1. Change project version

Place yourself on **DEV** branch.\
In **package.json** change version property.\
Don't forget to push your changes !

2. Create a tag

Place yourself on **release** branch.\
Merge **DEV** branch in **release** branch.\
Create a new tag:
```sh
# Create a tag
git tag -a verions_name -m "tag message"
# Push specific local tag
git push origin tag_name
# Push local tags
git push origin --tags
```


Note:
```sh
# Delete a local tag
git tag -d tag_name
```
