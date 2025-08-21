
    export type RemoteKeys = 'remoteApp1/Module' | 'remoteApp1/Screen1' | 'remoteApp1/routes';
    type PackageType<T> = T extends 'remoteApp1/routes' ? typeof import('remoteApp1/routes') :T extends 'remoteApp1/Screen1' ? typeof import('remoteApp1/Screen1') :T extends 'remoteApp1/Module' ? typeof import('remoteApp1/Module') :any;