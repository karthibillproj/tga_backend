
export class Utils {
    static CreatePromise<T>(obj: T): Promise<T> {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(obj);
            }, 2000);
        })
    }
}