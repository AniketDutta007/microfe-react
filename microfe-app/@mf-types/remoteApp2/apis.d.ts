
    export type RemoteKeys = 'remoteApp2/Module' | 'remoteApp2/Screen1' | 'remoteApp2/routes';
    type PackageType<T> = T extends 'remoteApp2/routes' ? typeof import('remoteApp2/routes') :T extends 'remoteApp2/Screen1' ? typeof import('remoteApp2/Screen1') :T extends 'remoteApp2/Module' ? typeof import('remoteApp2/Module') :any;