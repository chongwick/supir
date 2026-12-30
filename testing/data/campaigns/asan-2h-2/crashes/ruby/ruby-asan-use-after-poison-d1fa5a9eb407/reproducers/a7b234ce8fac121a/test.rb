def __clean(name)
    clean = name.to_s.scrub("_").tr("^A-Za-z0-9_", "_")
    clean.empty? || clean.match?(/\A[0-9]/) ? "_#{clean}" : clean
end
def __prop_set(object, name, value)
    if Hash === object || (Array === object && Integer === name)
        object[name] = value
    elsif object.respond_to?("#{name}=")
        object.public_send("#{name}=", value)
    elsif !object.frozen?
        object.instance_variable_set(:"@#{__clean(name)}", value)
    end
    value
end
class H < Hash
    def initialize_copy(*v22)
        v24 = sleep(0.001)
        v26 = super(*v22)
        return v26
    end
end
v1 = :a
v2 = :b
v3 = :c
v4 = Struct.new(v1, v2, v3)
v29 = 8.times()
v42 = v29.map() do
    v40 = Ractor.new() do
        v38 = 50.times() do
            v34 = H.new()
            v36 = Fiber.new(storage: v34) do
            end
            v37 = v36.resume()
        end
        next v38
    end
    next v40
end
v5 = v42.new()
v6 = 0
while (v6 < 6000000)
    v6 = (v6 + 1)
    v15 = (false << true)
    v17 = (v15 || nil)
    if v17
        v19 = true
    end
    v12 = __prop_set(v5, "a", v6)
end
