// 广场预编译只执行一次，编译完成后仅在场景仍可见时启动。
// 快速开关面板时覆盖旧回调，可避免重复编译或启动两条动画循环。
export function sceneWarmup(renderer,scene,camera){
  let ready=false,pending=false,resume;
  return callback=>{
    resume=callback;
    if(!callback||pending)return;
    if(ready)return callback();
    pending=true;
    renderer.compileAsync(scene,camera).catch(error=>{
      // 驱动不支持并行编译时仍可尝试常规首帧渲染。
      console.warn('预编译失败，改用首帧编译',error);
    }).then(()=>{
      ready=true;pending=false;
      resume?.();
    });
  };
}
