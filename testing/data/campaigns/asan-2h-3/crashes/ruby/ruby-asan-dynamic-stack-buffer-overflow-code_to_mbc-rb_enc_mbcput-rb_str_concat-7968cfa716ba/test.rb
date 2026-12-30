v3 = ["Emacs-Mule", "stateless-ISO-2022-JP"]
v52 = v3.each() do |v5|
    v6 = Encoding.find(v5)
    v13 = [16875520, 98304, 98464, 9371830, 9437344, 33089]
    v39 = v13.each() do |v15|
        begin
            v18 = "".force_encoding(v6)
            v19 = (v18 << v15)
        rescue StandardError => v21
        end
        begin
            v23 = v15.chr(v6)
        rescue StandardError => v25
        end
        begin
            v32 = "".ljust(100, " 42")
            v34 = (v32 + "%c")
            v35 = v34.force_encoding(v6)
            v36 = format(v35, v15)
        rescue StandardError => v38
        end
    end
    begin
        v42 = "".force_encoding(v6)
        v44 = (v42 << 2617286816)
    rescue StandardError => v46
    end
    begin
        v49 = 2617286816.chr(v6)
    rescue StandardError => v51
        v56 = Fiber.new() do
            v54 = :other
            next v54
        end
        begin
            next false
        ensure
            v62 = v56.transfer()
        end
    end
end
