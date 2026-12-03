using UnrealBuildTool;

public class NIARMine : ModuleRules
{
    public NIARMine(ReadOnlyTargetRules Target) : base(Target)
    {
        PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
        PublicDependencyModuleNames.AddRange(new string[]
        {
            "Core", "CoreUObject", "Engine", "InputCore", "AIModule"
        });
        PrivateDependencyModuleNames.AddRange(new string[] { });
    }
}
