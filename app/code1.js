gdjs.LevelSelectCode = {};
gdjs.LevelSelectCode.localVariables = [];
gdjs.LevelSelectCode.forEachIndex2 = 0;

gdjs.LevelSelectCode.forEachObjects2 = [];

gdjs.LevelSelectCode.forEachTemporary2 = null;

gdjs.LevelSelectCode.forEachTotalCount2 = 0;

gdjs.LevelSelectCode.GDBackObjects1= [];
gdjs.LevelSelectCode.GDBackObjects2= [];
gdjs.LevelSelectCode.GDDownloadObjects1= [];
gdjs.LevelSelectCode.GDDownloadObjects2= [];
gdjs.LevelSelectCode.GDAdsObjects1= [];
gdjs.LevelSelectCode.GDAdsObjects2= [];
gdjs.LevelSelectCode.GDConfigObjects1= [];
gdjs.LevelSelectCode.GDConfigObjects2= [];
gdjs.LevelSelectCode.GDApplyObjects1= [];
gdjs.LevelSelectCode.GDApplyObjects2= [];
gdjs.LevelSelectCode.GDBuyObjects1= [];
gdjs.LevelSelectCode.GDBuyObjects2= [];
gdjs.LevelSelectCode.GDLargeExitButtonObjects1= [];
gdjs.LevelSelectCode.GDLargeExitButtonObjects2= [];
gdjs.LevelSelectCode.GDLargePlayButtonObjects1= [];
gdjs.LevelSelectCode.GDLargePlayButtonObjects2= [];
gdjs.LevelSelectCode.GDLargeBuyButtonObjects1= [];
gdjs.LevelSelectCode.GDLargeBuyButtonObjects2= [];
gdjs.LevelSelectCode.GDHelpObjects1= [];
gdjs.LevelSelectCode.GDHelpObjects2= [];
gdjs.LevelSelectCode.GDHeartObjects1= [];
gdjs.LevelSelectCode.GDHeartObjects2= [];
gdjs.LevelSelectCode.GDLeftArrowObjects1= [];
gdjs.LevelSelectCode.GDLeftArrowObjects2= [];
gdjs.LevelSelectCode.GDNextObjects1= [];
gdjs.LevelSelectCode.GDNextObjects2= [];
gdjs.LevelSelectCode.GDPauseObjects1= [];
gdjs.LevelSelectCode.GDPauseObjects2= [];
gdjs.LevelSelectCode.GDPlayObjects1= [];
gdjs.LevelSelectCode.GDPlayObjects2= [];
gdjs.LevelSelectCode.GDPlusObjects1= [];
gdjs.LevelSelectCode.GDPlusObjects2= [];
gdjs.LevelSelectCode.GDRetryObjects1= [];
gdjs.LevelSelectCode.GDRetryObjects2= [];
gdjs.LevelSelectCode.GDMenuObjects1= [];
gdjs.LevelSelectCode.GDMenuObjects2= [];
gdjs.LevelSelectCode.GDRightArrowObjects1= [];
gdjs.LevelSelectCode.GDRightArrowObjects2= [];
gdjs.LevelSelectCode.GDShareObjects1= [];
gdjs.LevelSelectCode.GDShareObjects2= [];
gdjs.LevelSelectCode.GDWorldObjects1= [];
gdjs.LevelSelectCode.GDWorldObjects2= [];
gdjs.LevelSelectCode.GDStarObjects1= [];
gdjs.LevelSelectCode.GDStarObjects2= [];
gdjs.LevelSelectCode.GDMainMenuObjects1= [];
gdjs.LevelSelectCode.GDMainMenuObjects2= [];
gdjs.LevelSelectCode.GDNewSpriteObjects1= [];
gdjs.LevelSelectCode.GDNewSpriteObjects2= [];
gdjs.LevelSelectCode.GDLevelButtonObjects1= [];
gdjs.LevelSelectCode.GDLevelButtonObjects2= [];
gdjs.LevelSelectCode.GDPianoObjects1= [];
gdjs.LevelSelectCode.GDPianoObjects2= [];
gdjs.LevelSelectCode.GDLizardFemaleObjects1= [];
gdjs.LevelSelectCode.GDLizardFemaleObjects2= [];
gdjs.LevelSelectCode.GDGoRightObjects1= [];
gdjs.LevelSelectCode.GDGoRightObjects2= [];
gdjs.LevelSelectCode.GDGoLeftObjects1= [];
gdjs.LevelSelectCode.GDGoLeftObjects2= [];
gdjs.LevelSelectCode.GDPlayerObjects1= [];
gdjs.LevelSelectCode.GDPlayerObjects2= [];
gdjs.LevelSelectCode.GDBackground2Objects1= [];
gdjs.LevelSelectCode.GDBackground2Objects2= [];
gdjs.LevelSelectCode.GDInfo2Objects1= [];
gdjs.LevelSelectCode.GDInfo2Objects2= [];
gdjs.LevelSelectCode.GDInfoObjects1= [];
gdjs.LevelSelectCode.GDInfoObjects2= [];
gdjs.LevelSelectCode.GDPickedKeyObjects1= [];
gdjs.LevelSelectCode.GDPickedKeyObjects2= [];
gdjs.LevelSelectCode.GDTableObjects1= [];
gdjs.LevelSelectCode.GDTableObjects2= [];
gdjs.LevelSelectCode.GDGrassObjects1= [];
gdjs.LevelSelectCode.GDGrassObjects2= [];
gdjs.LevelSelectCode.GDFloorTileObjects1= [];
gdjs.LevelSelectCode.GDFloorTileObjects2= [];
gdjs.LevelSelectCode.GDFloorTileJumpthroughObjects1= [];
gdjs.LevelSelectCode.GDFloorTileJumpthroughObjects2= [];
gdjs.LevelSelectCode.GDFloorTileWalkThroughObjects1= [];
gdjs.LevelSelectCode.GDFloorTileWalkThroughObjects2= [];
gdjs.LevelSelectCode.GDPaintingObjects1= [];
gdjs.LevelSelectCode.GDPaintingObjects2= [];
gdjs.LevelSelectCode.GDQuitObjects1= [];
gdjs.LevelSelectCode.GDQuitObjects2= [];
gdjs.LevelSelectCode.GDGAMEoObjects1= [];
gdjs.LevelSelectCode.GDGAMEoObjects2= [];
gdjs.LevelSelectCode.GDRestartObjects1= [];
gdjs.LevelSelectCode.GDRestartObjects2= [];
gdjs.LevelSelectCode.GDPlayerVisualsOnlyObjects1= [];
gdjs.LevelSelectCode.GDPlayerVisualsOnlyObjects2= [];
gdjs.LevelSelectCode.GDHideObjects1= [];
gdjs.LevelSelectCode.GDHideObjects2= [];
gdjs.LevelSelectCode.GDFlatDarkJoystickObjects1= [];
gdjs.LevelSelectCode.GDFlatDarkJoystickObjects2= [];
gdjs.LevelSelectCode.GDGObjects1= [];
gdjs.LevelSelectCode.GDGObjects2= [];
gdjs.LevelSelectCode.GDDoorWinObjects1= [];
gdjs.LevelSelectCode.GDDoorWinObjects2= [];


gdjs.LevelSelectCode.eventsList0 = function(runtimeScene) {

};gdjs.LevelSelectCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("LevelButton"), gdjs.LevelSelectCode.GDLevelButtonObjects1);

for (gdjs.LevelSelectCode.forEachIndex2 = 0;gdjs.LevelSelectCode.forEachIndex2 < gdjs.LevelSelectCode.GDLevelButtonObjects1.length;++gdjs.LevelSelectCode.forEachIndex2) {
gdjs.LevelSelectCode.GDLevelButtonObjects2.length = 0;


gdjs.LevelSelectCode.forEachTemporary2 = gdjs.LevelSelectCode.GDLevelButtonObjects1[gdjs.LevelSelectCode.forEachIndex2];
gdjs.LevelSelectCode.GDLevelButtonObjects2.push(gdjs.LevelSelectCode.forEachTemporary2);
let isConditionTrue_0 = false;
if (true) {
{for(var i = 0, len = gdjs.LevelSelectCode.GDLevelButtonObjects2.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevelButtonObjects2[i].SetLabelText(gdjs.LevelSelectCode.GDLevelButtonObjects2[i].getVariables().getFromIndex(0).getAsString(), null);
}
}}
}

}


};gdjs.LevelSelectCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("LevelButton"), gdjs.LevelSelectCode.GDLevelButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelSelectCode.GDLevelButtonObjects1.length;i<l;++i) {
    if ( gdjs.LevelSelectCode.GDLevelButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.LevelSelectCode.GDLevelButtonObjects1[k] = gdjs.LevelSelectCode.GDLevelButtonObjects1[i];
        ++k;
    }
}
gdjs.LevelSelectCode.GDLevelButtonObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.LevelSelectCode.GDLevelButtonObjects1 */
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}{runtimeScene.getGame().getVariables().getFromIndex(9).setString(((gdjs.LevelSelectCode.GDLevelButtonObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.LevelSelectCode.GDLevelButtonObjects1[0].getVariables()).getFromIndex(1).getAsString());
}}

}


};gdjs.LevelSelectCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.LevelSelectCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29089900);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "Flutey Jazz.aac", 20, true, 50, 1);
}}

}


{


gdjs.LevelSelectCode.eventsList2(runtimeScene);
}


};

gdjs.LevelSelectCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LevelSelectCode.GDBackObjects1.length = 0;
gdjs.LevelSelectCode.GDBackObjects2.length = 0;
gdjs.LevelSelectCode.GDDownloadObjects1.length = 0;
gdjs.LevelSelectCode.GDDownloadObjects2.length = 0;
gdjs.LevelSelectCode.GDAdsObjects1.length = 0;
gdjs.LevelSelectCode.GDAdsObjects2.length = 0;
gdjs.LevelSelectCode.GDConfigObjects1.length = 0;
gdjs.LevelSelectCode.GDConfigObjects2.length = 0;
gdjs.LevelSelectCode.GDApplyObjects1.length = 0;
gdjs.LevelSelectCode.GDApplyObjects2.length = 0;
gdjs.LevelSelectCode.GDBuyObjects1.length = 0;
gdjs.LevelSelectCode.GDBuyObjects2.length = 0;
gdjs.LevelSelectCode.GDLargeExitButtonObjects1.length = 0;
gdjs.LevelSelectCode.GDLargeExitButtonObjects2.length = 0;
gdjs.LevelSelectCode.GDLargePlayButtonObjects1.length = 0;
gdjs.LevelSelectCode.GDLargePlayButtonObjects2.length = 0;
gdjs.LevelSelectCode.GDLargeBuyButtonObjects1.length = 0;
gdjs.LevelSelectCode.GDLargeBuyButtonObjects2.length = 0;
gdjs.LevelSelectCode.GDHelpObjects1.length = 0;
gdjs.LevelSelectCode.GDHelpObjects2.length = 0;
gdjs.LevelSelectCode.GDHeartObjects1.length = 0;
gdjs.LevelSelectCode.GDHeartObjects2.length = 0;
gdjs.LevelSelectCode.GDLeftArrowObjects1.length = 0;
gdjs.LevelSelectCode.GDLeftArrowObjects2.length = 0;
gdjs.LevelSelectCode.GDNextObjects1.length = 0;
gdjs.LevelSelectCode.GDNextObjects2.length = 0;
gdjs.LevelSelectCode.GDPauseObjects1.length = 0;
gdjs.LevelSelectCode.GDPauseObjects2.length = 0;
gdjs.LevelSelectCode.GDPlayObjects1.length = 0;
gdjs.LevelSelectCode.GDPlayObjects2.length = 0;
gdjs.LevelSelectCode.GDPlusObjects1.length = 0;
gdjs.LevelSelectCode.GDPlusObjects2.length = 0;
gdjs.LevelSelectCode.GDRetryObjects1.length = 0;
gdjs.LevelSelectCode.GDRetryObjects2.length = 0;
gdjs.LevelSelectCode.GDMenuObjects1.length = 0;
gdjs.LevelSelectCode.GDMenuObjects2.length = 0;
gdjs.LevelSelectCode.GDRightArrowObjects1.length = 0;
gdjs.LevelSelectCode.GDRightArrowObjects2.length = 0;
gdjs.LevelSelectCode.GDShareObjects1.length = 0;
gdjs.LevelSelectCode.GDShareObjects2.length = 0;
gdjs.LevelSelectCode.GDWorldObjects1.length = 0;
gdjs.LevelSelectCode.GDWorldObjects2.length = 0;
gdjs.LevelSelectCode.GDStarObjects1.length = 0;
gdjs.LevelSelectCode.GDStarObjects2.length = 0;
gdjs.LevelSelectCode.GDMainMenuObjects1.length = 0;
gdjs.LevelSelectCode.GDMainMenuObjects2.length = 0;
gdjs.LevelSelectCode.GDNewSpriteObjects1.length = 0;
gdjs.LevelSelectCode.GDNewSpriteObjects2.length = 0;
gdjs.LevelSelectCode.GDLevelButtonObjects1.length = 0;
gdjs.LevelSelectCode.GDLevelButtonObjects2.length = 0;
gdjs.LevelSelectCode.GDPianoObjects1.length = 0;
gdjs.LevelSelectCode.GDPianoObjects2.length = 0;
gdjs.LevelSelectCode.GDLizardFemaleObjects1.length = 0;
gdjs.LevelSelectCode.GDLizardFemaleObjects2.length = 0;
gdjs.LevelSelectCode.GDGoRightObjects1.length = 0;
gdjs.LevelSelectCode.GDGoRightObjects2.length = 0;
gdjs.LevelSelectCode.GDGoLeftObjects1.length = 0;
gdjs.LevelSelectCode.GDGoLeftObjects2.length = 0;
gdjs.LevelSelectCode.GDPlayerObjects1.length = 0;
gdjs.LevelSelectCode.GDPlayerObjects2.length = 0;
gdjs.LevelSelectCode.GDBackground2Objects1.length = 0;
gdjs.LevelSelectCode.GDBackground2Objects2.length = 0;
gdjs.LevelSelectCode.GDInfo2Objects1.length = 0;
gdjs.LevelSelectCode.GDInfo2Objects2.length = 0;
gdjs.LevelSelectCode.GDInfoObjects1.length = 0;
gdjs.LevelSelectCode.GDInfoObjects2.length = 0;
gdjs.LevelSelectCode.GDPickedKeyObjects1.length = 0;
gdjs.LevelSelectCode.GDPickedKeyObjects2.length = 0;
gdjs.LevelSelectCode.GDTableObjects1.length = 0;
gdjs.LevelSelectCode.GDTableObjects2.length = 0;
gdjs.LevelSelectCode.GDGrassObjects1.length = 0;
gdjs.LevelSelectCode.GDGrassObjects2.length = 0;
gdjs.LevelSelectCode.GDFloorTileObjects1.length = 0;
gdjs.LevelSelectCode.GDFloorTileObjects2.length = 0;
gdjs.LevelSelectCode.GDFloorTileJumpthroughObjects1.length = 0;
gdjs.LevelSelectCode.GDFloorTileJumpthroughObjects2.length = 0;
gdjs.LevelSelectCode.GDFloorTileWalkThroughObjects1.length = 0;
gdjs.LevelSelectCode.GDFloorTileWalkThroughObjects2.length = 0;
gdjs.LevelSelectCode.GDPaintingObjects1.length = 0;
gdjs.LevelSelectCode.GDPaintingObjects2.length = 0;
gdjs.LevelSelectCode.GDQuitObjects1.length = 0;
gdjs.LevelSelectCode.GDQuitObjects2.length = 0;
gdjs.LevelSelectCode.GDGAMEoObjects1.length = 0;
gdjs.LevelSelectCode.GDGAMEoObjects2.length = 0;
gdjs.LevelSelectCode.GDRestartObjects1.length = 0;
gdjs.LevelSelectCode.GDRestartObjects2.length = 0;
gdjs.LevelSelectCode.GDPlayerVisualsOnlyObjects1.length = 0;
gdjs.LevelSelectCode.GDPlayerVisualsOnlyObjects2.length = 0;
gdjs.LevelSelectCode.GDHideObjects1.length = 0;
gdjs.LevelSelectCode.GDHideObjects2.length = 0;
gdjs.LevelSelectCode.GDFlatDarkJoystickObjects1.length = 0;
gdjs.LevelSelectCode.GDFlatDarkJoystickObjects2.length = 0;
gdjs.LevelSelectCode.GDGObjects1.length = 0;
gdjs.LevelSelectCode.GDGObjects2.length = 0;
gdjs.LevelSelectCode.GDDoorWinObjects1.length = 0;
gdjs.LevelSelectCode.GDDoorWinObjects2.length = 0;

gdjs.LevelSelectCode.eventsList3(runtimeScene);
gdjs.LevelSelectCode.GDBackObjects1.length = 0;
gdjs.LevelSelectCode.GDBackObjects2.length = 0;
gdjs.LevelSelectCode.GDDownloadObjects1.length = 0;
gdjs.LevelSelectCode.GDDownloadObjects2.length = 0;
gdjs.LevelSelectCode.GDAdsObjects1.length = 0;
gdjs.LevelSelectCode.GDAdsObjects2.length = 0;
gdjs.LevelSelectCode.GDConfigObjects1.length = 0;
gdjs.LevelSelectCode.GDConfigObjects2.length = 0;
gdjs.LevelSelectCode.GDApplyObjects1.length = 0;
gdjs.LevelSelectCode.GDApplyObjects2.length = 0;
gdjs.LevelSelectCode.GDBuyObjects1.length = 0;
gdjs.LevelSelectCode.GDBuyObjects2.length = 0;
gdjs.LevelSelectCode.GDLargeExitButtonObjects1.length = 0;
gdjs.LevelSelectCode.GDLargeExitButtonObjects2.length = 0;
gdjs.LevelSelectCode.GDLargePlayButtonObjects1.length = 0;
gdjs.LevelSelectCode.GDLargePlayButtonObjects2.length = 0;
gdjs.LevelSelectCode.GDLargeBuyButtonObjects1.length = 0;
gdjs.LevelSelectCode.GDLargeBuyButtonObjects2.length = 0;
gdjs.LevelSelectCode.GDHelpObjects1.length = 0;
gdjs.LevelSelectCode.GDHelpObjects2.length = 0;
gdjs.LevelSelectCode.GDHeartObjects1.length = 0;
gdjs.LevelSelectCode.GDHeartObjects2.length = 0;
gdjs.LevelSelectCode.GDLeftArrowObjects1.length = 0;
gdjs.LevelSelectCode.GDLeftArrowObjects2.length = 0;
gdjs.LevelSelectCode.GDNextObjects1.length = 0;
gdjs.LevelSelectCode.GDNextObjects2.length = 0;
gdjs.LevelSelectCode.GDPauseObjects1.length = 0;
gdjs.LevelSelectCode.GDPauseObjects2.length = 0;
gdjs.LevelSelectCode.GDPlayObjects1.length = 0;
gdjs.LevelSelectCode.GDPlayObjects2.length = 0;
gdjs.LevelSelectCode.GDPlusObjects1.length = 0;
gdjs.LevelSelectCode.GDPlusObjects2.length = 0;
gdjs.LevelSelectCode.GDRetryObjects1.length = 0;
gdjs.LevelSelectCode.GDRetryObjects2.length = 0;
gdjs.LevelSelectCode.GDMenuObjects1.length = 0;
gdjs.LevelSelectCode.GDMenuObjects2.length = 0;
gdjs.LevelSelectCode.GDRightArrowObjects1.length = 0;
gdjs.LevelSelectCode.GDRightArrowObjects2.length = 0;
gdjs.LevelSelectCode.GDShareObjects1.length = 0;
gdjs.LevelSelectCode.GDShareObjects2.length = 0;
gdjs.LevelSelectCode.GDWorldObjects1.length = 0;
gdjs.LevelSelectCode.GDWorldObjects2.length = 0;
gdjs.LevelSelectCode.GDStarObjects1.length = 0;
gdjs.LevelSelectCode.GDStarObjects2.length = 0;
gdjs.LevelSelectCode.GDMainMenuObjects1.length = 0;
gdjs.LevelSelectCode.GDMainMenuObjects2.length = 0;
gdjs.LevelSelectCode.GDNewSpriteObjects1.length = 0;
gdjs.LevelSelectCode.GDNewSpriteObjects2.length = 0;
gdjs.LevelSelectCode.GDLevelButtonObjects1.length = 0;
gdjs.LevelSelectCode.GDLevelButtonObjects2.length = 0;
gdjs.LevelSelectCode.GDPianoObjects1.length = 0;
gdjs.LevelSelectCode.GDPianoObjects2.length = 0;
gdjs.LevelSelectCode.GDLizardFemaleObjects1.length = 0;
gdjs.LevelSelectCode.GDLizardFemaleObjects2.length = 0;
gdjs.LevelSelectCode.GDGoRightObjects1.length = 0;
gdjs.LevelSelectCode.GDGoRightObjects2.length = 0;
gdjs.LevelSelectCode.GDGoLeftObjects1.length = 0;
gdjs.LevelSelectCode.GDGoLeftObjects2.length = 0;
gdjs.LevelSelectCode.GDPlayerObjects1.length = 0;
gdjs.LevelSelectCode.GDPlayerObjects2.length = 0;
gdjs.LevelSelectCode.GDBackground2Objects1.length = 0;
gdjs.LevelSelectCode.GDBackground2Objects2.length = 0;
gdjs.LevelSelectCode.GDInfo2Objects1.length = 0;
gdjs.LevelSelectCode.GDInfo2Objects2.length = 0;
gdjs.LevelSelectCode.GDInfoObjects1.length = 0;
gdjs.LevelSelectCode.GDInfoObjects2.length = 0;
gdjs.LevelSelectCode.GDPickedKeyObjects1.length = 0;
gdjs.LevelSelectCode.GDPickedKeyObjects2.length = 0;
gdjs.LevelSelectCode.GDTableObjects1.length = 0;
gdjs.LevelSelectCode.GDTableObjects2.length = 0;
gdjs.LevelSelectCode.GDGrassObjects1.length = 0;
gdjs.LevelSelectCode.GDGrassObjects2.length = 0;
gdjs.LevelSelectCode.GDFloorTileObjects1.length = 0;
gdjs.LevelSelectCode.GDFloorTileObjects2.length = 0;
gdjs.LevelSelectCode.GDFloorTileJumpthroughObjects1.length = 0;
gdjs.LevelSelectCode.GDFloorTileJumpthroughObjects2.length = 0;
gdjs.LevelSelectCode.GDFloorTileWalkThroughObjects1.length = 0;
gdjs.LevelSelectCode.GDFloorTileWalkThroughObjects2.length = 0;
gdjs.LevelSelectCode.GDPaintingObjects1.length = 0;
gdjs.LevelSelectCode.GDPaintingObjects2.length = 0;
gdjs.LevelSelectCode.GDQuitObjects1.length = 0;
gdjs.LevelSelectCode.GDQuitObjects2.length = 0;
gdjs.LevelSelectCode.GDGAMEoObjects1.length = 0;
gdjs.LevelSelectCode.GDGAMEoObjects2.length = 0;
gdjs.LevelSelectCode.GDRestartObjects1.length = 0;
gdjs.LevelSelectCode.GDRestartObjects2.length = 0;
gdjs.LevelSelectCode.GDPlayerVisualsOnlyObjects1.length = 0;
gdjs.LevelSelectCode.GDPlayerVisualsOnlyObjects2.length = 0;
gdjs.LevelSelectCode.GDHideObjects1.length = 0;
gdjs.LevelSelectCode.GDHideObjects2.length = 0;
gdjs.LevelSelectCode.GDFlatDarkJoystickObjects1.length = 0;
gdjs.LevelSelectCode.GDFlatDarkJoystickObjects2.length = 0;
gdjs.LevelSelectCode.GDGObjects1.length = 0;
gdjs.LevelSelectCode.GDGObjects2.length = 0;
gdjs.LevelSelectCode.GDDoorWinObjects1.length = 0;
gdjs.LevelSelectCode.GDDoorWinObjects2.length = 0;


return;

}

gdjs['LevelSelectCode'] = gdjs.LevelSelectCode;
