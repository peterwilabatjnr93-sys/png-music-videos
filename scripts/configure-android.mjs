import { readFile, writeFile } from 'node:fs/promises';

const manifestPath = 'android/app/src/main/AndroidManifest.xml';
let manifest = await readFile(manifestPath, 'utf8');
const appIdMeta = '<meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="@string/admob_app_id" />';
if (!manifest.includes('com.google.android.gms.ads.APPLICATION_ID')) {
  manifest = manifest.replace('<application', '<application\n        ' + appIdMeta);
  await writeFile(manifestPath, manifest);
}

const stringsPath = 'android/app/src/main/res/values/strings.xml';
let strings = await readFile(stringsPath, 'utf8');
if (!strings.includes('name="admob_app_id"')) {
  strings = strings.replace('</resources>', '    <string name="admob_app_id">ca-app-pub-3940256099942544~3347511713</string>\n</resources>');
  await writeFile(stringsPath, strings);
}
console.log('Configured Google official sample AdMob app ID for test ads only.');
