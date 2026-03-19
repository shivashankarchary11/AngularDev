# DON'T INSTALL ANYTHING

ALL README-00-<something> describes settings that have ALREADY BEEN MODIFIED on this WORKSPACE.

It is interesting for you, so you could reuse those settings for your projets and that's why it is decribed here.

but YOU DON'T HAVE TO INSTALL ANYTHING AGAIN !

# Ng16+ complementary install

## Reveal karma conf (often needed)

ANgular v15 removed the karma conf BUT it is very usefull!

- https://github.com/stryker-mutator/stryker-js/issues/3871
- https://github.com/stryker-mutator/stryker-js/pull/4054
- https://github.com/angular/angular-cli/issues/24294

        npx ng generate config karma

### test selection

https://stackoverflow.com/questions/74890907/after-migration-to-angular-15-context-was-removed-from-test-ts

![img.png](img/testing-question.png)
![img_1.png](img/test-filtering.png)

## Reveal environments files (if needed for legacy libs, but overall not recommended)

https://dev.to/this-is-angular/angular-15-what-happened-to-environmentts-koh

      ng generate environments

https://dev.to/thisdotmedia/runtime-environment-configuration-with-angular-4f5j
