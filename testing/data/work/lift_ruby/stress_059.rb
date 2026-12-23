def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
def __pairs(object)
    case object
    when Hash then object.to_a
    when nil, Array, String then __values(object).each_with_index.map { |item, index| [index, item] }
    else
        return object.instance_variables.map { |name| [name.to_s.delete_prefix("@"), object.instance_variable_get(name)] } unless object.respond_to?(:each)
        Enumerator.new do |sink|
            index = -1
            object.each { |item| sink.yield(index += 1, item) }
        end
    end
end
v1 = 0
Object.define_method(:f_2) do |*|
    v3 = ->(*) do
        v13 = [2, ""]
        v24 = (v1 == 2)
        v17 = { v1 => v13, "" => v24 }
        for v19, v20 in __pairs(v17)
            return
            puts(v19, v19)
        end
        return v1
        v15 = (-0.0)
        for v22 in __values(v15)
            if __php_true(1)
                return
            end
            v22 = (__php_true(v22) || __php_true(v13))
        end
    end
    v1 = 5
    v19 = nil
    return v19
end
v8 = f_2()
v13 = [2, ""]
puts(v13)
