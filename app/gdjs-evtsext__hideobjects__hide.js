
gdjs.evtsExt__HideObjects__Hide = gdjs.evtsExt__HideObjects__Hide || {};

/**
 * Behavior generated from 
 */
gdjs.evtsExt__HideObjects__Hide.Hide = class Hide extends gdjs.RuntimeBehavior {
  constructor(instanceContainer, behaviorData, owner) {
    super(instanceContainer, behaviorData, owner);
    this._runtimeScene = instanceContainer;

    this._onceTriggers = new gdjs.OnceTriggers();
    this._behaviorData = {};
    this._sharedData = gdjs.evtsExt__HideObjects__Hide.Hide.getSharedData(
      instanceContainer,
      behaviorData.name
    );
    
  }

  // Hot-reload:
  updateFromBehaviorData(oldBehaviorData, newBehaviorData) {
    

    return true;
  }

  // Network sync:
  getNetworkSyncData() {
    return {
      ...super.getNetworkSyncData(),
      props: {
        
      }
    };
  }
  updateFromNetworkSyncData(networkSyncData) {
    super.updateFromNetworkSyncData(networkSyncData);
    
  }

  // Properties:
  
}

/**
 * Shared data generated from 
 */
gdjs.evtsExt__HideObjects__Hide.Hide.SharedData = class HideSharedData {
  constructor(sharedData) {
    
  }
  
  // Shared properties:
  
}

gdjs.evtsExt__HideObjects__Hide.Hide.getSharedData = function(instanceContainer, behaviorName) {
  if (!instanceContainer._HideObjects_HideSharedData) {
    const initialData = instanceContainer.getInitialSharedDataForBehavior(
      behaviorName
    );
    instanceContainer._HideObjects_HideSharedData = new gdjs.evtsExt__HideObjects__Hide.Hide.SharedData(
      initialData
    );
  }
  return instanceContainer._HideObjects_HideSharedData;
}

// Methods:
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext = {};
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDObjectObjects1= [];
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDObjectObjects2= [];
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDObjectObjects3= [];
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects1= [];
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2= [];
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects3= [];
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects1= [];
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects2= [];
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects3= [];


gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
/* Unknown object - skipped. */if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
}
if (isConditionTrue_0) {
gdjs.copyArray(eventsFunctionContext.getObjects("Player"), gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2);
{for(var i = 0, len = gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2[i].setColor("44;13;13");
}
}{gdjs.VariablesContainer.badVariable.setBoolean(true);
}{gdjs.VariablesContainer.badVariable.setBoolean(false);
}{/* Unknown object - skipped. */}{for(var i = 0, len = gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2[i].setZOrder(0);
}
}{gdjs.VariablesContainer.badVariable.setNumber(0);
}{/* Unknown object - skipped. */}}

}


{

gdjs.copyArray(eventsFunctionContext.getObjects("Player"), gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
/* Unknown object - skipped. */}
if (isConditionTrue_0) {
/* Reuse gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2 */
{for(var i = 0, len = gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2[i].setColor("245;245;245");
}
}{gdjs.VariablesContainer.badVariable.setBoolean(false);
}{/* Unknown object - skipped. */}{for(var i = 0, len = gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2[i].setZOrder(10);
}
}{/* Unknown object - skipped. */}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
/* Unknown object - skipped. */if (isConditionTrue_0) {
{/* Unknown object - skipped. */}{/* Unknown object - skipped. */}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
/* Unknown object - skipped. */if (isConditionTrue_0) {
{/* Unknown object - skipped. */}{/* Unknown object - skipped. */}}

}


};gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.mapOfGDgdjs_9546evtsExt_9595_9595HideObjects_9595_9595Hide_9546Hide_9546prototype_9546HideFunctionContext_9546GDHideObjectObjects2Objects = Hashtable.newFrom({"HideObject": gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects2});
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.mapOfGDgdjs_9546evtsExt_9595_9595HideObjects_9595_9595Hide_9546Hide_9546prototype_9546HideFunctionContext_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2});
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.eventsList1 = function(runtimeScene, eventsFunctionContext) {

{

gdjs.copyArray(eventsFunctionContext.getObjects("HideObject"), gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects2);
gdjs.copyArray(eventsFunctionContext.getObjects("Player"), gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.mapOfGDgdjs_9546evtsExt_9595_9595HideObjects_9595_9595Hide_9546Hide_9546prototype_9546HideFunctionContext_9546GDHideObjectObjects2Objects, gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.mapOfGDgdjs_9546evtsExt_9595_9595HideObjects_9595_9595Hide_9546Hide_9546prototype_9546HideFunctionContext_9546GDPlayerObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
}
if (isConditionTrue_0) {
/* Reuse gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects2 */
/* Reuse gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2 */
{for(var i = 0, len = gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects2.length ;i < len;++i) {
    gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects2[i].setZOrder(10);
}
}{for(var i = 0, len = gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2[i].setZOrder(0);
}
}{for(var i = 0, len = gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2[i].setColor("107;107;107");
}
}{for(var i = 0, len = gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects2.length ;i < len;++i) {
    gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects2[i].getBehavior(eventsFunctionContext.getBehaviorName("Opacity")).setOpacity(200);
}
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(eventsFunctionContext.getObjects("HideObject"), gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects1);
gdjs.copyArray(eventsFunctionContext.getObjects("Player"), gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects1);
{for(var i = 0, len = gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects1.length ;i < len;++i) {
    gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects1[i].setZOrder(0);
}
}{for(var i = 0, len = gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects1[i].setZOrder(10);
}
}{for(var i = 0, len = gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects1[i].setColor("255;255;255");
}
}{for(var i = 0, len = gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects1.length ;i < len;++i) {
    gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects1[i].getBehavior(eventsFunctionContext.getBehaviorName("Opacity")).setOpacity(255);
}
}}

}


};gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.eventsList2 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.eventsList0(runtimeScene, eventsFunctionContext);
}


{


gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.eventsList1(runtimeScene, eventsFunctionContext);
}


};

gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunction = function(Player, HideObject, parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._runtimeScene;
var thisObjectList = [this.owner];
var Object = Hashtable.newFrom({Object: thisObjectList});
var Behavior = this.name;
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
, "Player": Player
, "HideObject": HideObject
},
  _objectArraysMap: {
"Object": thisObjectList
, "Player": gdjs.objectsListsToArray(Player)
, "HideObject": gdjs.objectsListsToArray(HideObject)
},
  _behaviorNamesMap: {
"Behavior": Behavior
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("HideObjects"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("HideObjects"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        eventsFunctionContext._objectArraysMap[objectName].push(object);
      }
      return object;    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return that._onceTriggers; }
};

gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDObjectObjects3.length = 0;
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects1.length = 0;
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2.length = 0;
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects3.length = 0;
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects1.length = 0;
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects2.length = 0;
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects3.length = 0;

gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.eventsList2(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDObjectObjects3.length = 0;
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects1.length = 0;
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects2.length = 0;
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDPlayerObjects3.length = 0;
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects1.length = 0;
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects2.length = 0;
gdjs.evtsExt__HideObjects__Hide.Hide.prototype.HideFunctionContext.GDHideObjectObjects3.length = 0;


return;
}

gdjs.evtsExt__HideObjects__Hide.Hide.prototype.doStepPreEvents = function() {
  this._onceTriggers.startNewFrame();
};


gdjs.registerBehavior("HideObjects::Hide", gdjs.evtsExt__HideObjects__Hide.Hide);
