function main() {
    let proto = $vm.createCustomTestGetterSetterWithSharedStructure();
    let sibling = $vm.createCustomTestGetterSetterWithSharedStructure();

    $vm.installPropertyInlineCacheClearingWatchpointWithDeadOwner(proto, "customAccessor", sibling);
}
main();
