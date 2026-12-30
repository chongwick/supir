SEQ_DENIED = %w[
    ARGF Binding Dir ENV Etc Fiddle File FileTest FileUtils Gem IO Kernel ObjectSpace Open3 PTY Pathname
    Process RbConfig RubyVM Signal Socket Tempfile TracePoint
].freeze
def __const(name)
    path = name.to_s.delete_prefix("\\").gsub("\\", "::")
    path.split("::").any? { |part| SEQ_DENIED.include?(part) } ? nil : Object.const_get(path)
rescue NameError, LoadError
    nil
end
def __rescues(*names)
    found = names.map { |name| __const(name) }.select { |cls| Class === cls && cls <= Exception }
    found.empty? ? [StandardError] : found
end
v4 = Ractor.new() do
    v19 = nil
    v21 = v19.message()
    next v21
end
v5 = 20
v6 = v5.times()
v26 = v6.map() do
    v20 = Ractor.main()
    v19 = nil
    v21 = v19.message()
    v22 = (v20 && v21)
    v24 = Ractor.new(v22) do |v9|
        begin
            v11 = Ractor.main()
            v13 = (v11 << 3)
            v14 = Ractor.main()
            v15 = v9.value()
            v16 = (v14 << v15)
            next v16
        rescue *__rescues("Ractor::Error") => v19
            next v22
        end
    end
    next v24
end
v28 = (v5 != 1)
v29 = v28.times()
v33 = v29.map() do
    v31 = Ractor.receive()
    next v31
end
v34 = v33.tally()
v35 = v34.sort()
