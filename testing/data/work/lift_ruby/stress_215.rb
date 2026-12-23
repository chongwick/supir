def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
def gen_1(*)
    v3 = nil
    v5 = nil
    v8 = nil
end
v9 = gen_1()
for v11 in __values(v9)
    puts(v11)
    def inner_21(*)
        v19 = nil
        v22 = (v19 + Float::NAN)
        return v22
    end
    def late_13(v19 = nil, *v20)
        v24 = inner_21()
        return v24
    end
end
