    $stdout.should_receive(:write).with("string")
    printf("%s", "string")
